# Founder evaluation runbook (GTM-009B)

Public catalog: `/evaluate`. Requests use Netlify Forms (`evaluation-request`).
Feedback uses `evaluation-feedback`. This is the company form inbox — not a
second CRM and not the Repave hosted-generate waitlist.

## Launch blockers (production)

Forms are not proven until all of these are true:

1. `/evaluate` is on production Netlify (`opsdevco.de`), not only a PR preview.
2. Netlify UI → project `zingy-lamington-a3286a` → Forms → **Enable form detection** (this is a UI toggle, not git).
3. After that toggle, trigger a production deploy so Netlify parses `public/__forms.html`.
4. Forms list shows `evaluation-request` and `evaluation-feedback`.
5. Form notifications → Email notification to the founder inbox already on the Netlify account (do not invent an address in git).
6. A founder submits a real request and sees the inbox row plus email.

POST target is `/__forms.html`. A GET 200 on that file is not proof the POST handler is registered.

Deploy previews may register forms separately from production. Local `next dev`
POSTs fail and must not be counted as production. Honeypot field `bot-field`
must stay empty. Correlation `EVAL-…` values are labels, not authentication.

## Workflow

REQUESTED → REVIEWED → ACCEPTED or DECLINED → PREPARED → ACTIVE → COMPLETED →
FEEDBACK_RECORDED → CLOSED

Track state in the Netlify submission notes or a private founder note. Do not
put evaluator PII in git, Umami, or public pages.

## Review a request

1. Open Netlify → Forms → `evaluation-request`.
2. Confirm required fields: name, email, role, `scenario_id`, consent=yes.
3. Reject honeypot (`bot-field` filled) as spam.
4. Accept only `AVAILABLE` scenarios (`gtm-009a-v1`, `gtm-009b-mint-v1`).
5. Email the evaluator. Do not claim a tenant exists.

## Prepare

### gtm-009a-v1 (Repave)

From `opsdevcode/repave` on a founder workstation, not production EKS:

```bash
scripts/run-evaluation-lab-gtm-009a.sh
```

Share the recorded public page `https://opsdevco.de/labs/repave-evaluation`
and walk the same fixture. No apply. No customer clone. No AWS credentials.

### gtm-009b-mint-v1 (Mint / SpecMint)

Walk `https://opsdevco.de/labs/mint` (captured compiler output). Optional
founder-side replay with the public specmint CLI against
`examples/projects/local-marker`. Do not run `mint apply` as the evaluation.

### Overpass / Toll / Dispatch

Stay NOT_AVAILABLE until a public-safe fixture and evidence package exist.

## Evaluator instructions (send by email)

- You will inspect OpsDevCode-owned examples, not your production repos.
- Recorded pages are the evidence. Commands the founder runs are plan/observe/check only.
- You will not receive proprietary source, cluster access, or cloud keys.
- After the session, send feedback at `https://opsdevco.de/evaluate/feedback`.

## Evidence

Keep PLAN ≠ APPLY, UNKNOWN ≠ DRIFT, SKIP ≠ PASS. Copy the recorded transcript
from `docs/evaluation-lab/scenarios/gtm-009a-v1/` in Repave. Do not invent
customer outcomes.

## Cleanup

Delete local fixture workdirs. Do not leave evaluator data in public git.
Netlify form retention follows the site’s Netlify plan; export then delete if
the evaluator asks.

## Follow-up

Use the request reference (`EVAL-YYYYMMDD-…`). Schedule another AVAILABLE
scenario or decline BYO/self-hosted until those modes ship.
