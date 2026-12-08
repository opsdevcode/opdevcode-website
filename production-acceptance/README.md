# Production acceptance (marketing axe)

Manual production checks against live hosts. Not wired into merge-blocking CI — use the
[`a11y`](../a11y/README.md) job for pre-merge accessibility gates on static `out/` builds.

## Nine-route axe (extended)

[`verification-matrix.json`](verification-matrix.json) lists production URLs, including:

- `https://opsdevco.de/integrations`
- `https://opsdevco.de/integrations/develop`
- One catalog detail route (`local-sandbox-ensure-marker`)

```bash
npm install
npx playwright install chromium
node production-acceptance/run-nine-route-axe.mjs
```

Reports land in `production-acceptance/reports/production-axe-nine-routes.json`.
