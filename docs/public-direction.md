# Public direction contract

Shipped payload: [`lib/public-direction.ts`](../lib/public-direction.ts). Process labels: [`lib/public-direction.disclosure.ts`](../lib/public-direction.disclosure.ts) (tests and docs only; pages must not import it).

Public routes: `/direction` (availability) and `/updates` (sequenced facts). There is no company blog; `/updates` is not a dated feed.

## Disclosure

| Level        | Meaning                                                                          | In this repository   |
| ------------ | -------------------------------------------------------------------------------- | -------------------- |
| `PUBLIC`     | Explicitly allowlisted. May ship on public routes, metadata, and client bundles. | Yes, only these rows |
| `CONTROLLED` | Partner or evaluator material. Not stored here.                                  | No                   |
| `PRIVATE`    | Default. Unpublished work, strategy, and schedules.                              | No                   |

Default disclosure is `PRIVATE`. The shipped payload has no classification tokens. Pages must not import the process module. Export scan fails if `CONTROLLED` or quoted `PRIVATE` appear in `out/`.

## Availability ladder

`active development` / `proof` / `guided eval` / `verified public` / `GA`

No family is verified public or GA. The public `/direction` page names Mint, Repave, Overpass, Toll, and Dispatch, and renders only in-use states. Unused rungs stay in this contract. Product pages keep maturity labels; this contract is availability. Families are independently adoptable: there is no mandatory first product and no required sequence.

## Mint and SpecMint

Only [`PUBLIC_MINT_SPECMINT_ALLOWLIST`](../lib/public-direction.ts) may mention those names on `/direction` and `/updates`. Mint compiles without SpecMint. Hosted SpecMint is not a customer SKU. Mint language docs may link via `MINT_LANGUAGE_DOCS_URL` (`https://mint.opsdevco.de`); do not treat that host as a product door in `PRODUCT_URLS`. Mint availability stays at `proof` (Alpha / Developer Preview) unless the founder raises it.

## Leakage

- No dates, quarters, or unpublished work on the public routes
- No private schedules in client JS, source maps, `out/`, or page metadata
- `CONTROLLED` and quoted `PRIVATE` stay out of the client bundle
- `productionBrowserSourceMaps` is false
- `scripts/scan-public-direction-leakage.mjs` scans the payload, pages, process module, and `out/` when present

Promotion of new facts is a founder content review, then an allowlist PR. The review workflow is not stored in this public repository.
