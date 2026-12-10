# Contributing

Company process (branch, PR, squash, no tool-vendor authorship):
[OpsDevCode CONTRIBUTING](https://github.com/opsdevcode/.github/blob/main/CONTRIBUTING.md).

This guide covers **this repo**: Netlify previews, `Version Check`, and Conventional Commits.

## Development workflow

1. Fork or create a branch from `main`.
2. Make your changes locally.
3. Open a pull request.
4. **Check the Netlify deploy preview** — Netlify posts a preview URL in the PR. Verify your changes before merging.
5. Merge only after the preview looks correct.
6. **After merge**: Update local `main` and delete the merged branch:
   ```bash
   git checkout main && git pull
   git branch -d feat/your-branch   # or docs/..., fix/..., etc.
   ```

## Pull requests

All changes to `main` must go through a PR.

Required checks on pull requests (branch protection — do not change from this PR):

- `Version Check` (`version` job) — **merge-blocking** today

Also runs on every PR (always reports; no workflow path filters):

- `Quality` (`quality` job) — lint, typecheck, unit tests
- `Quality` (`a11y` job) — axe WCAG 2.2 A/AA when UI-affecting paths change; otherwise prints `Not applicable — no UI-affecting changes` and completes successfully

`testsRun` vs `mergeBlockingVerified`: see [a11y/README.md](a11y/README.md). The `a11y` check is **tests-run** in CI on this workflow. Making it **merge-blocking** requires adding the `a11y` check name to branch protection (separate from this PR; this PR does not change branch protections).

`Direct Push Guard` runs on pushes to `main`. It **passes** when the commit
belongs to a merged pull request (including GitHub UI merge/squash), and
**fails** only for a true direct `git push` from an account that is not
allowlisted. Optional: define repo variable `ALLOWED_DIRECT_PUSH_USERS` with a
comma-separated list of GitHub usernames that may push to `main` without a PR.

Note: comparing `github.actor` to the org name (`opsdevcode`) is not an owner
bypass — use the allowlist or a merged PR.

## Conventional Commits

This repo uses Conventional Commits. Examples:

- `feat: add new landing page`
- `fix: correct broken link`
- `chore: update dependencies`
- `docs: update README`

Add `!` or a `BREAKING CHANGE` footer for major bumps.

## Versioning

Versioning is driven by Conventional Commits and automated releases on `main`:

- `feat:` → minor bump
- `fix:` or `perf:` → patch bump
- `BREAKING CHANGE` or `type!:` → major bump

The Release workflow uses Conventional Commits to tag and publish releases on
every merge to `main`.

## Deployment (Netlify)

The site is hosted on [Netlify](https://www.netlify.com). To connect or redeploy:

1. Sign in at [app.netlify.com](https://app.netlify.com) (free account).
2. **Add new site** → **Import from Git** → choose **GitHub** → authorize.
3. Select `opsdevcode/opdevcode-website`.
4. Netlify reads `netlify.toml` — build: `npm run build`, publish: `out/`.
5. Deploy.
6. (Optional) Add custom domain `opsdevco.de` in **Site settings** → **Domain management**. DNS is Route53/Pulumi, not GoDaddy record edits. See [docs/CLI-SETUP.md](docs/CLI-SETUP.md) and [docs/PRODUCT-DOMAINS.md](docs/PRODUCT-DOMAINS.md).

Every push to the deploy branch (`main`) triggers a production deploy. **Feature-branch pushes do not publish production.** **PRs get preview deploys by default** — each PR gets a unique URL (`deploy-preview-<PR#>--<site>.netlify.app`). Always verify the preview before merging.

Netlify form detection and evaluation form email hooks are **not** configured from this repo. They are adopted in `opsdevcode/repave-aws-infra` Pulumi stack `netlify` against the existing site `zingy-lamington-a3286a`. Do not create a second Netlify site from the CLI (`netlify init` / Add new site) to “fix” Forms.

## Navigation and CTA acceptance

Standing review rule (also in `.cursor/rules/html-pr-review.mdc`):

- Nav, cards, and CTAs must have real destinations. No `#`, empty, placeholder, or fake-available actions.
- Hash links are in-page navigation only when the label says so (skip to content, on-page section list). Do not use `#products`, `#architecture`, `#pricing`, or `#contact` as the destination for those topics — use `/products`, `/architecture`, `/services`, `/about`, `/direction`, `/updates`, Calendly, or mailto.
- Public availability and sequenced facts ship only from the allowlist in [`lib/public-direction.ts`](lib/public-direction.ts). Process classification lives in [`lib/public-direction.disclosure.ts`](lib/public-direction.disclosure.ts) and must not be imported by pages. See [`docs/public-direction.md`](docs/public-direction.md).
- Reuse existing pages. Do not create thin pages just to retire an anchor.
- Links navigate; buttons act. Keep native new-tab behavior on external URLs.
- Accept a change only after desktop, mobile menu, keyboard (focus, skip link, Escape), direct URL load, Back, and product-selection journeys work.
- Public marketing and documentation sites must not show a hosting-provider promotional badge, including "Powered by Netlify". Turn the badge off in the Netlify project settings. Do not upgrade the plan to remove it. If that setting is locked, use a script-src policy that does not allow unsafe-inline, and do not weaken an existing policy to do so. Verify in a fresh browser session on desktop and mobile.

For CLI-based deploy and domain setup, see [docs/CLI-SETUP.md](docs/CLI-SETUP.md).

## Branch protection (GitHub Settings)

Configure branch protection for `main` in **Settings → Branches → Add rule**:

1. **Branch name pattern**: `main`
2. **Require a pull request before merging**: Yes
   - Require approvals: 1 (or your team's preference)
   - **Require review from Code Owners**: Yes (uses `.github/CODEOWNERS`)
   - Dismiss stale reviews when new commits are pushed: optional
3. **Require status checks to pass before merging**: Yes
   - Require branches to be up to date: Yes
   - Status checks: `version` (from Version Check workflow)
4. **Do not allow bypassing the above settings**: recommended
5. **Restrict who can push to matching branches**: optional (e.g. limit to opsdevcode org members)
