# Public direction contract

Source of truth: [`lib/public-direction.ts`](../lib/public-direction.ts).

Public routes: `/direction` (availability) and `/updates` (sequenced facts). There is no company blog; `/updates` is not a dated feed.

## Disclosure

| Level        | Meaning                                                                          | In this repository   |
| ------------ | -------------------------------------------------------------------------------- | -------------------- |
| `PUBLIC`     | Explicitly allowlisted. May ship on public routes, metadata, and client bundles. | Yes, only these rows |
| `CONTROLLED` | Partner or evaluator material. Not stored here.                                  | No                   |
| `PRIVATE`    | Default. Unpublished work, strategy, and schedules.                              | No                   |

Default disclosure is `PRIVATE`. Adding a row without `disclosure: 'PUBLIC'` is a contract break. Tests refuse `CONTROLLED` or `PRIVATE` objects in the shipped arrays.

## Availability ladder

`active development` / `proof` / `guided eval` / `verified public` / `GA`

No family is verified public or GA. Product pages keep maturity labels; this contract is availability.

## Mint and SpecMint

Only [`PUBLIC_MINT_SPECMINT_ALLOWLIST`](../lib/public-direction.ts) may mention those names on `/direction` and `/updates`. Hosted SpecMint is not a customer SKU. Do not advertise `https://mint.opsdevco.de`.

## Leakage

- No dates, quarters, or unpublished work on the public routes
- No private schedules in client JS, source maps, `out/`, or page metadata
- `productionBrowserSourceMaps` is false
- `scripts/scan-public-direction-leakage.mjs` scans the contract, pages, and `out/` when present

Promotion of new facts is a founder content review, then an allowlist PR. The review workflow is not stored in this public repository.
