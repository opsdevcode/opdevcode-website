import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildEvent, inferPublicEvent, sourceSurfaceFromPath } from '../lib/analytics.contract.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function read(rel) {
  return readFileSync(join(root, rel), 'utf8')
}

describe('guided evaluation lab', () => {
  it('publishes /evaluate with available scenarios only in the request select', () => {
    assert.equal(existsSync(join(root, 'src/app/evaluate/page.tsx')), true)
    const catalog = read('lib/evaluation-catalog.ts')
    const page = read('src/app/evaluate/page.tsx')
    const form = read('components/evaluate/EvaluateRequestForm.tsx')
    assert.match(page, /Explore real engineering capabilities using controlled/)
    assert.match(page, /No customer source, GitHub App, production credentials/)
    assert.match(catalog, /gtm-009a-v1/)
    assert.match(catalog, /gtm-009b-mint-v1/)
    assert.match(catalog, /availability: 'NOT_AVAILABLE'/)
    assert.match(form, /availableScenarios/)
    assert.match(form, /name="evaluation-request"/)
    assert.match(form, /aria-hidden="true"/)
    assert.match(form, /data-netlify="true"/)
    assert.match(form, /postNetlifyForm/)
    assert.match(form, /markEvaluationStartOnce/)
    assert.match(form, /contact_name/)
    assert.match(form, /name="consent"/)
    assert.doesNotMatch(form, /environment has been provisioned/)
    assert.doesNotMatch(page, /EvaluateAnalytics/)
    assert.doesNotMatch(page, /self-serve tenant/)
  })

  it('does not advertise unfinished Overpass, Toll, or Dispatch modes as available', () => {
    const catalog = read('lib/evaluation-catalog.ts')
    const overpassBlock = catalog.slice(catalog.indexOf('gtm-009b-overpass-v1'))
    assert.match(overpassBlock, /availability: 'NOT_AVAILABLE'/)
    assert.match(catalog, /gtm-009b-toll-v1/)
    assert.match(catalog, /gtm-009b-dispatch-v1/)
    assert.doesNotMatch(read('components/evaluate/EvaluateRequestForm.tsx'), /ISOLATED_INTERACTIVE/)
  })

  it('does not treat a thanks GET as persistence or evaluation_submit', () => {
    const thanks = read('src/app/evaluate/thanks/page.tsx')
    const body = read('components/evaluate/EvaluateThanksBody.tsx')
    const form = read('components/evaluate/EvaluateRequestForm.tsx')
    assert.match(thanks, /direct visit is not a stored request/)
    assert.doesNotMatch(thanks, /evaluation_submit/)
    assert.match(body, /No submission was recorded for this visit/)
    assert.match(body, /readAcceptedEvaluation/)
    assert.match(form, /name: 'evaluation_submit'/)
    assert.match(form, /result.ok/)
    assert.match(read('public/__forms.html'), /name="evaluation-request"/)
    assert.match(read('public/__forms.html'), /name="evaluation-feedback"/)
    assert.match(read('lib/evaluation-session.ts'), /NETLIFY_FORMS_POST_PATH = '\/__forms.html'/)
    assert.doesNotMatch(body, /\?ref=/)
    assert.match(body, /href=\{EVALUATE_FEEDBACK_HREF\}/)
  })

  it('reuses the original request reference for feedback and does not invent one', () => {
    const feedback = read('components/evaluate/EvaluateFeedbackForm.tsx')
    assert.match(feedback, /Original request reference/)
    assert.match(feedback, /aria-hidden="true"/)
    assert.match(feedback, /readAcceptedEvaluation/)
    assert.doesNotMatch(feedback, /makeEvaluationRequestRef/)
    assert.match(feedback, /not a login/)
    assert.doesNotMatch(feedback, /umami/)
    assert.match(feedback, /EVAL_QUERY_REF_KEY/)
    assert.doesNotMatch(feedback, /replaceState/)
    assert.equal(
      buildEvent('evaluation_submit', {
        product: 'company',
        source_surface: 'evaluate',
        request_ref: 'EVAL-20261201-5c7fb9',
      }),
      null
    )
  })

  it('maps /evaluate to the existing GTM event names', () => {
    assert.equal(sourceSurfaceFromPath('/evaluate'), 'evaluate')
    const start = buildEvent('evaluation_start', {
      product: 'company',
      source_surface: 'evaluate',
      cta: 'evaluate',
    })
    assert.equal(start?.name, 'evaluation_start')
    const submit = buildEvent('evaluation_submit', {
      product: 'company',
      source_surface: 'evaluate',
      cta: 'evaluate',
    })
    assert.equal(submit?.name, 'evaluation_submit')
    const cta = inferPublicEvent('/evaluate', '/')
    assert.equal(cta?.name, 'evaluation_cta')
    assert.equal(
      buildEvent('evaluation_submit', {
        product: 'company',
        source_surface: 'evaluate',
        email: 'hidden@example.com',
      }),
      null
    )
  })

  it('wires footer, labs CTA, primary nav, and sitemap to /evaluate', () => {
    assert.match(read('components/Footer.tsx'), /href="\/evaluate"/)
    assert.match(read('components/Header.tsx'), /href: '\/evaluate'/)
    assert.match(read('components/labs/LabsCtas.tsx'), /EVALUATE_HREF/)
    assert.match(read('src/app/sitemap.ts'), /\/evaluate\/feedback/)
    assert.match(read('a11y/ui-impact-map.json'), /"\/evaluate"/)
    assert.match(read('docs/evaluation-lab/FOUNDER-RUNBOOK.md'), /Launch blockers/)
  })

  it('points form detection at infra IaC rather than a UI-only toggle', () => {
    const runbook = read('docs/evaluation-lab/FOUNDER-RUNBOOK.md')
    assert.match(runbook, /repave-aws-infra/)
    assert.match(runbook, /stack `netlify`/)
    assert.match(runbook, /ignore_html_forms/)
    assert.match(runbook, /GET 200 on that file is not proof/)
    assert.doesNotMatch(runbook, /this is a UI toggle, not git/)
    assert.match(read('docs/CLI-SETUP.md'), /stack `netlify`/)
  })
})
