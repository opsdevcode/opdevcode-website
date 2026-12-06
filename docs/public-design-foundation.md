# Public design foundation (dual-surface B+A)

Approved creative direction for the OpsDevCode public product family. This document is the adoption contract — not a shared npm package or synchronized deploy.

## Principles

- **Paper editorial** for narrative, portfolio, philosophy, CTAs.
- **Ink engineering** (`#121614` base) for technical demonstrations and workbenches.
- **Independence by design. Unity by choice.** / **Independent products. One connected platform.** — exact taglines, unchanged.
- Workbenches are **illustrative or verified fixtures**, labeled **not live UI** / **plan-only** where applicable.
- No `overflow-x: hidden` on `body` to mask layout defects.

## Tokens (CSS custom properties)

Maintain in each product’s public stylesheet (company: `src/styles/site.css`):

| Token | Value | Use |
| --- | --- | --- |
| Ink deep | `#121614` | Workbench background |
| Ink surface | `#1a1f1c` | Panels, cards on ink |
| Ink elevated | `#242a26` | Selected / hover on ink |
| Ink rule | `#3a423c` | Borders on ink |
| Ink text | `#e8e4db` | Body on ink |
| Ink muted | `#9aa095` | Meta, labels on ink |
| Accent line | `#c4841a` | Product accent strokes |
| Frame narrow | `min(100% - 1.25rem, 76rem)` | Interior editorial width |

Paper tokens remain the existing site `--color-*` scale on the company site.

## Composition

- **Split hero (≥960px):** editorial column + ink bench column; full-bleed via `50vw` negative margin pattern (see `.home-hero-dual`, `.mint-hero-dual`).
- **Portfolio cards:** left accent border per product color.
- **Philosophy / elevated sections:** subtle background lift, no fake workbench on every page.

## Workbench conventions

- Toolbar: fixture label chip + uppercase status note (`ILLUSTRATIVE`, `PLAN-ONLY`, `NOT LIVE UI`).
- Desktop SVG + mobile stacked alternative where flow is spatial.
- Detail panel uses `p.bench-detail-title` (not `h4`) to preserve heading order for axe.
- Keyboard: interactive nodes `button` or `role="button"` with Enter/Space.

## Navigation and footer

- Company header: product discovery menu, return path to `/`.
- Product sites: company link in header/footer; product mark in hero eyebrow.
- Footer: legal, evaluate/waitlist, company — unchanged routes, restyled only.

## Accessibility

- Full-site axe in CI (required check).
- Focus visible on ink controls.
- `aria-live="polite"` on workbench detail panels.
- Viewport checks: 320, 375, 768, 1024, 1440 — no horizontal overflow; no headline clipping under bench.

## Drift prevention

1. **Company:** `npm test` contract tests for hero markers, mint workbench stages, homepage spacing.
2. **Repave:** `tests/test_public_family.py`, `test_service_mode_middleware.py` (public landing strings).
3. **Static product sites:** `tests/site.test.mjs` hero/workbench markers.
4. **Manual:** compare against `prototypes/public-v2/**/final` before merge.

## Adoption per repo

Copy tokens and BEM blocks (`platform-workbench*`, `lifecycle-workbench*`, `mint-spec-workbench*`) into each product’s public CSS — do not add cross-repo build dependencies.