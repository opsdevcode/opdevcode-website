# OpsDevCode Website

**OpsDevCode company/public website.**

Company and product ecosystem site for [OpsDevCode](https://opsdevco.de). Built with [Next.js](https://nextjs.org) (App Router, static export) and deployed on Netlify. This is not the Repave product site; that lives at [repave.opsdevco.de](https://repave.opsdevco.de).

|                     |                                                                                                         |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| Maturity            | Public company site. Product pages are portfolio context, not a substitute for `{product}.opsdevco.de`. |
| Authoritative scope | `opsdevco.de` marketing/company surface. Product runtimes own their hosts.                              |
| Architecture        | this README · [docs/PRODUCT-DOMAINS.md](docs/PRODUCT-DOMAINS.md)                                        |
| Local test          | `npm run check`                                                                                         |
| Accessibility       | `A11Y_BASE_REF=origin/main npm run test:a11y` ([a11y/README.md](a11y/README.md))                        |
| Company process     | [OpsDevCode CONTRIBUTING](https://github.com/opsdevcode/.github/blob/main/CONTRIBUTING.md)              |

## Ownership

| Concern           | Owner                                      |
| ----------------- | ------------------------------------------ |
| Company site      | This repo (Netlify)                        |
| Product hosts     | Product repos + infra                      |
| Production deploy | Netlify on `main` (not `repave-aws-infra`) |

## Tech stack

- **Next.js 15** — React App Router, `output: 'export'`
- **Static HTML** — published from `out/`
- **SEO** — `sitemap.ts`, `robots.ts`, Open Graph, JSON-LD

## Development

```bash
npm install
npm run dev
```

Runs at [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Output: `out/` (see `netlify.toml` publish directory).

Quality gate:

```bash
npm run check
```

## Site architecture

| Route                                            | Role                                                                                        |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `/`                                              | Company thesis, problem, ecosystem, products                                                |
| `/products`                                      | Portfolio                                                                                   |
| `/products/{mint,repave,overpass,toll,dispatch}` | Compact product identity; Mint lives on the company site. Domain hosts are `*.opsdevco.de`. |
| `/approach`                                      | How the parts fit; Convergence boundary                                                     |
| `/services`                                      | Secondary advisory / implementation                                                         |
| `/about`                                         | Company and founder                                                                         |
| `/privacy`                                       | Privacy                                                                                     |
| `/security`                                      | Security and trust: hosted vs self-hosted responsibility, verified practices, reporting     |

Redirects: `/tools` → `/products`, `/agentic` → `/products/dispatch`.

**Content ownership:** product definitions follow OpsDevCode ADRs and sibling identity repos (Mint language, Repave, Overpass, Toll, Dispatch). Convergence remains independent. SpecMint is the lifecycle runtime, not a customer SKU.

## Scripts

| Command                 | Description                                                                   |
| ----------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`           | Next.js dev server                                                            |
| `npm run build`         | Static production export                                                      |
| `npm start`             | Serve the Next production server (not used by Netlify)                        |
| `npm run check`         | Lint, format, typecheck, tests                                                |
| `npm run catalog:sync`  | Regenerate `data/integration-catalog.v0.json` from pinned `catalog/fixtures/` |
| `npm run catalog:check` | Fail CI when generated catalog drifts from fixtures                           |
| `npm test`              | Node test runner against `lib/` contracts + a11y detector                     |
| `npm run test:a11y`     | axe WCAG 2.2 A/AA suite (requires build + Chromium)                           |
| `npm run og:generate`   | Generate OG image (requires Playwright)                                       |

## Deployment

Deployed on [Netlify](https://netlify.com). Build: `npm run build`, publish: `out/`.

- **Production**: [opsdevco.de](https://opsdevco.de)
- **Preview**: Each PR gets a deploy preview URL

See [CONTRIBUTING.md](CONTRIBUTING.md) for workflow and PR guidelines.

Product hostname ownership and activation rules are documented in
[docs/PRODUCT-DOMAINS.md](docs/PRODUCT-DOMAINS.md).

## Integration catalog fixtures

Public integration metadata is generated offline from committed pins under
`catalog/fixtures/` (no private repo credentials or live registry fetch in CI).

| Fixture                            | Role                                                                                             |
| ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| `integration-portfolio.v0.json`    | Sanitized `opsdevcode.integration-portfolio/v0` fragment (compositions, overlays, evidence refs) |
| `mint-registry-records-<tag>.json` | Snapshot of `mint.catalog-records/v0` at the pinned registry tag                                 |

To refresh after authoritative metadata changes in `opsdevcode/integrations` or
`opsdevcode/mint-registry`:

1. Update `catalog/fixtures/integration-portfolio.v0.json` with any new public
   composition entries or evidence rows.
2. Refresh the mint-registry snapshot at the tag named in `mintRegistryPin`
   (copy `records/v0.json` into `catalog/fixtures/mint-registry-records-<tag>.json`).
3. Run `npm run catalog:sync` and commit both fixtures and `data/integration-catalog.v0.json`.
4. Confirm `npm run catalog:check` passes locally (CI runs the same check).
