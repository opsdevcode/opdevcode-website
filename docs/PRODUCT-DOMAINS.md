# Product domains

OpsDevCode is the company namespace. Public product identity uses
`<product>.opsdevco.de`. Runtime topology is independent: Overpass, Toll, and
Dispatch implementation may still live in the Repave engine until extraction.

Convergence is not a product and must not receive a product-style subdomain.

## Ownership

| Role              | Owner                                                         |
| ----------------- | ------------------------------------------------------------- |
| Registrar         | GoDaddy                                                       |
| Authoritative DNS | AWS Route53                                                   |
| DNS changes       | Pulumi (`opsdevcode/repave-aws-infra`, stack `domains`)       |
| Company website   | Netlify (`opsdevco.de`, `www`; site `zingy-lamington-a3286a`) |
| Company Forms     | Pulumi stack `netlify` in `opsdevcode/repave-aws-infra`       |
| Product HTTP      | EKS ingress-nginx NLB (IP-mode, AWS Load Balancer Controller) |

Do **not** manage product records at GoDaddy. Do **not** run
`npm run domain:godaddy` (retired). Do **not** 200-rewrite product hosts
on Netlify; those names are Route53 aliases to the cluster NLB.

`repave.opsdevco.de` remains a **delegated child** Route53 zone. The parent
`opsdevco.de` zone holds Netlify, mail, and product aliases plus NS for
`repave`.

Mint’s public funnel is the company page `https://opsdevco.de/products/mint`
(plus audience, get-started, and `/labs/mint`). Do **not** put Mint in
`PRODUCT_URLS` / `PRODUCT_HOST_LIVE`. Do **not** href `https://mint.opsdevco.de`
from this site while that host presents a TLS name mismatch. Do **not**
200-rewrite `mint.opsdevco.de` onto this Netlify site. DNS and serving for that
hostname are a sibling workstream, not this repo.

`repave.dev` is a permanent **308** to `https://repave.opsdevco.de` (path and
query preserved) via ingress-nginx; the portal `CanonicalHostMiddleware` is
backup for the same hosts.

## Current registry

| Host                        | Role                  | Serving                                                        |
| --------------------------- | --------------------- | -------------------------------------------------------------- |
| `opsdevco.de`               | Company               | Netlify                                                        |
| `www.opsdevco.de`           | Company               | CNAME → apex (Netlify 301 to apex)                             |
| `opsdevco.de/products/mint` | Mint sales / adoption | Netlify company funnel                                         |
| `mint.opsdevco.de`          | Mint language site    | EKS ingress (specmint-language static image); Pages fallback   |
| `repave.opsdevco.de`        | Repave                | EKS / child Route53 zone                                       |
| `overpass.opsdevco.de`      | Overpass              | EKS (parent Route53 alias → NLB)                               |
| `toll.opsdevco.de`          | Toll                  | EKS (parent Route53 alias → NLB)                               |
| `dispatch.opsdevco.de`      | Dispatch              | EKS (parent Route53 alias → NLB)                               |
| `lantern.opsdevco.de`       | Lantern (intended)    | Not serving. Company page is `/lantern`. Do not link the host. |

The application registry is `PRODUCT_URLS` in `lib/site.ts`. Intended hosts
remain `<product>.opsdevco.de`. **Visitor links on this site only go to hosts
that currently answer GET** (`PRODUCT_HOST_LIVE`). A live product host is a
public identity surface, not an evaluation door. Company guided evaluation is
`https://opsdevco.de/evaluate`. Hosted generate waitlist remains
`https://repave.opsdevco.de/waitlist`. Do not send unauthenticated visitors to
`/try`.

Do not CNAME sibling product hosts to the Repave origin (CanonicalHostMiddleware
would 308 them). Do not link unauthenticated visitors to private GitHub product
repositories.
