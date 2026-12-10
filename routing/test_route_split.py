"""Isolated tests for the route split. No production ingress is contacted."""

from __future__ import annotations

import json
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from route_split import (
    RuntimeOriginUnavailable,
    SplitConfig,
    Upstream,
    classify,
    load_config_text,
    proxy_once,
)

ROOT = Path(__file__).resolve().parent
CUTOVER = ROOT / "production-cutover.json"


class _Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_GET(self) -> None:  # noqa: N802
        host = self.headers.get("Host", "")
        cookie = self.headers.get("Cookie")
        if self.path.startswith("/down"):
            self.close_connection = True
            return
        if "redirect" in self.path:
            body = b""
            self.send_response(302)
            self.send_header("Location", "/auth/callback")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        body = json.dumps({"path": self.path, "host": host, "cookie": cookie}).encode()
        self.send_response(200)
        if self.path.startswith("/api/"):
            self.send_header("Access-Control-Allow-Origin", "https://repave.opsdevco.de")
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt: str, *args: object) -> None:
        return


def _serve() -> tuple[ThreadingHTTPServer, str]:
    server = ThreadingHTTPServer(("127.0.0.1", 0), _Handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    host, port = server.server_address
    return server, f"http://{host}:{port}"


def _up(name: str, origin: str) -> Upstream:
    item = Upstream.__new__(Upstream)
    object.__setattr__(item, "name", name)
    object.__setattr__(item, "origin", origin)
    return item


def test_runtime_prefixes_outrank_informational_pages() -> None:
    assert classify("/", enabled=True).upstream == "static"
    assert classify("/products/repave", enabled=True).upstream == "static"
    assert classify("/static/brand/mark.svg", enabled=True).upstream == "static"
    assert classify("/auth/callback?code=1", enabled=True).upstream == "runtime"
    assert classify("/api/v1/session", enabled=True).upstream == "runtime"
    assert classify("/healthz", enabled=True).upstream == "runtime"
    assert classify("/portal", enabled=True).upstream == "runtime"
    assert classify("/waitlist", enabled=True).upstream == "runtime"
    assert classify("/intent/123", enabled=True).upstream == "runtime"
    assert classify("/", enabled=False).upstream == "runtime"


def test_production_config_preserves_canonical_host_and_https() -> None:
    config = load_config_text(CUTOVER.read_text(encoding="utf-8"))
    assert config.public_host == "repave.opsdevco.de"
    assert config.static_origin.origin.startswith("https://")
    assert config.runtime_origin.origin == "https://existing-runtime-origin.invalid"
    assert config.enabled is False


def test_rejects_proxy_recursion_and_http_origins() -> None:
    try:
        Upstream("static", "http://preview.example")
    except ValueError as exc:
        assert "https" in str(exc)
    else:
        raise AssertionError("http origin was accepted")
    try:
        SplitConfig(
            public_host="repave.opsdevco.de",
            static_origin=Upstream("static", "https://repave.opsdevco.de"),
            runtime_origin=Upstream("runtime", "https://runtime.internal"),
        )
    except ValueError as exc:
        assert "recurs" in str(exc)
    else:
        raise AssertionError("recursive origin was accepted")


def test_forwards_host_cookie_cors_and_redirect_without_following() -> None:
    static_server, static_base = _serve()
    runtime_server, runtime_base = _serve()
    try:
        config = SplitConfig(
            public_host="repave.opsdevco.de",
            static_origin=_up("static", static_base),
            runtime_origin=_up("runtime", runtime_base),
            enabled=True,
        )
        page = proxy_once(
            config,
            "/",
            host="repave.opsdevco.de",
            cookie="session=abc",
            origin_override={"static": static_base, "runtime": runtime_base},
        )
        body = json.loads(page.body)
        assert page.upstream == "static"
        assert body["host"] == "repave.opsdevco.de"
        assert body["cookie"] == "session=abc"
        api = proxy_once(
            config,
            "/api/session",
            host="repave.opsdevco.de",
            origin_override={"static": static_base, "runtime": runtime_base},
        )
        assert api.upstream == "runtime"
        assert ("Access-Control-Allow-Origin", "https://repave.opsdevco.de") in api.headers
        redirect = proxy_once(
            config,
            "/auth/redirect",
            host="repave.opsdevco.de",
            origin_override={"static": static_base, "runtime": runtime_base},
        )
        assert redirect.status == 302
        assert ("Location", "/auth/callback") in redirect.headers
    finally:
        static_server.shutdown()
        runtime_server.shutdown()


def test_runtime_origin_unavailable_names_rollback() -> None:
    config = SplitConfig(
        public_host="repave.opsdevco.de",
        static_origin=_up("static", "http://127.0.0.1:1"),
        runtime_origin=_up("runtime", "http://127.0.0.1:2"),
        enabled=True,
    )
    try:
        proxy_once(
            config,
            "/healthz",
            host="repave.opsdevco.de",
            origin_override={"static": "http://127.0.0.1:1", "runtime": "http://127.0.0.1:2"},
        )
    except RuntimeOriginUnavailable as exc:
        assert exc.upstream == "runtime"
        assert "enabled=false" in str(exc)
    else:
        raise AssertionError("unavailable origin returned a response")


if __name__ == "__main__":
    test_runtime_prefixes_outrank_informational_pages()
    test_production_config_preserves_canonical_host_and_https()
    test_rejects_proxy_recursion_and_http_origins()
    test_forwards_host_cookie_cors_and_redirect_without_following()
    test_runtime_origin_unavailable_names_rollback()
    print("routing tests ok")
