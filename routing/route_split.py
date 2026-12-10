"""Isolated route split for product hostnames.

Informational pages go to the static website origin. Application, authentication,
API, waitlist, portal, and health routes stay on the runtime origin. This module
is not wired to production DNS or ingress.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from http.client import HTTPConnection
from typing import Mapping
from urllib.parse import urlsplit

RUNTIME_PREFIXES = (
    "/auth",
    "/api",
    "/healthz",
    "/portal",
    "/waitlist",
    "/intent",
)


@dataclass(frozen=True)
class Upstream:
    name: str
    origin: str

    def __post_init__(self) -> None:
        parts = urlsplit(self.origin)
        if parts.scheme != "https":
            raise ValueError(f"{self.name} origin must be https: {self.origin}")
        if not parts.netloc:
            raise ValueError(f"{self.name} origin missing host: {self.origin}")


@dataclass(frozen=True)
class SplitConfig:
    public_host: str
    static_origin: Upstream
    runtime_origin: Upstream
    enabled: bool = True

    def __post_init__(self) -> None:
        if self.static_origin.origin.rstrip("/") == self.runtime_origin.origin.rstrip("/"):
            raise ValueError("static and runtime origins must differ")
        for upstream in (self.static_origin, self.runtime_origin):
            host = urlsplit(upstream.origin).netloc.split(":")[0].lower()
            if host == self.public_host.lower():
                raise ValueError(
                    f"{upstream.name} origin host equals the public host {self.public_host}; "
                    "that would recurse the proxy"
                )


@dataclass(frozen=True)
class RouteDecision:
    upstream: str
    prefix: str


def classify(path: str, *, enabled: bool) -> RouteDecision:
    """Runtime prefixes win over the informational default."""
    bare = path.split("?", 1)[0] or "/"
    if not bare.startswith("/"):
        bare = "/" + bare
    if not enabled:
        return RouteDecision("runtime", "rollback")
    for prefix in RUNTIME_PREFIXES:
        if bare == prefix or bare.startswith(prefix + "/"):
            return RouteDecision("runtime", prefix)
    return RouteDecision("static", "informational")


def load_config(payload: Mapping[str, object]) -> SplitConfig:
    static = payload["static_origin"]
    runtime = payload["runtime_origin"]
    if not isinstance(static, str) or not isinstance(runtime, str):
        raise ValueError("static_origin and runtime_origin must be https URL strings")
    enabled = payload.get("enabled", True)
    if not isinstance(enabled, bool):
        raise ValueError("enabled must be a boolean")
    public_host = payload["public_host"]
    if not isinstance(public_host, str) or not public_host:
        raise ValueError("public_host is required")
    return SplitConfig(
        public_host=public_host,
        static_origin=Upstream("static", static),
        runtime_origin=Upstream("runtime", runtime),
        enabled=enabled,
    )


def load_config_text(text: str) -> SplitConfig:
    data = json.loads(text)
    if not isinstance(data, dict):
        raise ValueError("route split config must be a JSON object")
    return load_config(data)


@dataclass(frozen=True)
class ProxyResult:
    status: int
    body: bytes
    headers: tuple[tuple[str, str], ...]
    upstream: str


def _request(origin: str, path: str, *, host: str, cookie: str | None) -> tuple[int, bytes, list[tuple[str, str]]]:
    parts = urlsplit(origin)
    port = parts.port or (443 if parts.scheme == "https" else 80)
    # Tests use http origins only through serve_once, which bypasses Upstream's https rule
    # by calling this helper with an explicit http base. Production config rejects http.
    connection = HTTPConnection(parts.hostname or "", port, timeout=2)
    headers = {"Host": host}
    if cookie:
        headers["Cookie"] = cookie
    try:
        connection.request("GET", path, headers=headers)
        response = connection.getresponse()
        payload = response.read()
        returned = [(key, value) for key, value in response.getheaders()]
        return response.status, payload, returned
    finally:
        connection.close()


def proxy_once(
    config: SplitConfig,
    path: str,
    *,
    host: str,
    cookie: str | None = None,
    origin_override: Mapping[str, str] | None = None,
) -> ProxyResult:
    decision = classify(path, enabled=config.enabled)
    origin = config.runtime_origin.origin if decision.upstream == "runtime" else config.static_origin.origin
    if origin_override is not None:
        origin = origin_override[decision.upstream]
    try:
        status, body, headers = _request(origin, path, host=host, cookie=cookie)
    except OSError as exc:
        raise RuntimeOriginUnavailable(decision.upstream, origin) from exc
    return ProxyResult(status=status, body=body, headers=tuple(headers), upstream=decision.upstream)


class RuntimeOriginUnavailable(Exception):
    def __init__(self, upstream: str, origin: str) -> None:
        super().__init__(f"{upstream} origin unavailable: {origin}. Roll back by setting enabled=false.")
        self.upstream = upstream
        self.origin = origin
