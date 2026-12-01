# Public-estate analytics

First-party [Umami](https://umami.is) for GTM questions about the public
OpsDevCode estate. **GTM analytics is not product evidence.** Do not reuse it
for compliance, governance, lifecycle, cost, or infrastructure proof.

Collector: `https://analytics.opsdevco.de`  
Property: **OpsDevCode Public Estate** (same website ID on all five public hosts)

## Why Umami

Self-hosted, no Google Analytics / PostHog / Plausible, no session replay, and
a hostname we control.

## Production-only

The tracker loads only when all of these are true:

- `NEXT_PUBLIC_UMAMI_WEBSITE_ID` is a UUID
- Netlify `CONTEXT` is unset or `production` (never deploy-preview / branch-deploy)
- `window.location.hostname` is `opsdevco.de` or `www.opsdevco.de`

Set the website ID only on the Netlify **production** context after the one-time
Umami admin step in `repave-aws-infra` `docs/analytics.md`. The tracker gate
must read `process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID` as a direct member access
so the Next.js client bundle inlines the UUID. A production rebuild is required
after changing that build-time variable.

## Events

Pageviews are native Umami pageviews. Custom events:

- `product_explore` — click toward a product host
- `evaluation_cta` — waitlist, evaluate, Calendly, or contact
- `proof_view` — Repave `/proof`, company `/labs` evidence panels (`proof_type: other`), and the recorded Repave evaluation (`/labs/repave-evaluation`, `proof_type: lifecycle`)
- `evaluation_start` — first focus on the `/evaluate` request form (once per
  browser session), simulated labs, and `/labs/mint` (`product: mint`). Opening
  `/evaluate` alone is not a start.
- `evaluation_submit` — after a successful Netlify Forms POST from the request
  form, and Repave waitlist confirm. Direct visits to `/evaluate/thanks` do not
  fire it. Never includes form fields. Feedback POSTs do not fire it.

Allowed properties: `product`, `source_surface`, `cta`, `proof_type`,
`destination_product`. Contract: `lib/analytics.contract.mjs`.

## Privacy

Do not send names, emails, repository names, form contents, tokens, or query
strings as custom properties. Do not call `identify`. Do not add analytics
cookies. Do not put `EVAL-…` correlation labels in page URLs: Umami records
pageview `url` and `referrer`. Feedback reuses `sessionStorage`; the thanks
page must not append `?ref=`.

A blocking `beforeInteractive` script strips `ref` from `location` and installs
Umami `data-before-send` **before** `script.js` can send a pageview. A React
`useEffect` on the feedback form is not the gate: Umami would already have
captured `url`/`referrer`. UTM query params stay; only `ref` / `request_ref` /
EVAL-… values are removed.

Recommended founder-content UTM (do not hard-code post names):

`utm_source=linkedin&utm_medium=organic_social&utm_campaign=founder_content&utm_content=<stable-post-topic>`

## Failure

Analytics is non-blocking. If the collector is down, the company site still
renders and navigates.

## Baseline

Activation is recorded when production first sends pageviews. Data before that
instant was not collected.
