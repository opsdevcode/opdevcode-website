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
    assert.match(catalog, /ISOLATED_INTERACTIVE/)
    assert.match(form, /availableScenarios/)
    assert.match(form, /name="evaluation-request"/)
    assert.match(form, /data-netlify="true"/)
    assert.match(form, /contact_name/)
    assert.match(form, /name="consent"/)
    assert.match(form, /does not provision/)
    assert.doesNotMatch(form, /environment has been provisioned/)
    assert.doesNotMatch(page, /self-serve tenant/)
  })

  it('does not advertise unfinished Overpass, Toll, or Dispatch modes as available', () => {
    const catalog = read('lib/evaluation-catalog.ts')
    const overpassBlock = catalog.slice(catalog.indexOf('gtm-009b-overpass-v1'))
    assert.match(overpassBlock, /availability: 'NOT_AVAILABLE'/)
    assert.match(catalog, /gtm-009b-toll-v1/)
    assert.match(catalog, /gtm-009b-dispatch-v1/)
    assert.doesNotMatch(read('components/evaluate/EvaluateRequestForm.tsx'), /ISOLATED_INTERACTIVE/)
    assert.doesNotMatch(read('src/app/evaluate/page.tsx'), /unrestricted cloud/)
  })

  it('keeps confirmation and feedback private of analytics PII', () => {
    const thanks = read('src/app/evaluate/thanks/page.tsx')
    const feedback = read('src/app/evaluate/feedback/page.tsx')
    const analytics = read('components/evaluate/EvaluateAnalytics.tsx')
    assert.match(thanks, /Nothing was provisioned/)
    assert.match(feedback, /EvaluateFeedbackForm/)
    assert.match(analytics, /evaluation_submit/)
    assert.doesNotMatch(analytics, /email/)
    assert.doesNotMatch(analytics, /contact_name/)
    assert.doesNotMatch(read('components/evaluate/EvaluateFeedbackForm.tsx'), /umami/)
  })

  it('maps /evaluate to the existing GTM event names', () => {
    assert.equal(sourceSurfaceFromPath('/evaluate'), 'evaluate')
    assert.equal(sourceSurfaceFromPath('/evaluate/thanks'), 'evaluate')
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
    assert.equal(cta?.properties.cta, 'evaluate')
    assert.equal(
      buildEvent('evaluation_submit', {
        product: 'company',
        source_surface: 'evaluate',
        email: 'hidden@example.com',
      }),
      null
    )
  })

  it('wires footer, labs CTA, and sitemap to /evaluate', () => {
    assert.match(read('components/Footer.tsx'), /href="\/evaluate"/)
    assert.match(read('components/labs/LabsCtas.tsx'), /EVALUATE_HREF/)
    assert.match(read('src/app/sitemap.ts'), /\/evaluate\/feedback/)
    assert.match(read('a11y/ui-impact-map.json'), /"\/evaluate"/)
  })
})
