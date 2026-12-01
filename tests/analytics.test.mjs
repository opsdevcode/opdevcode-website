import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  EVAL_QUERY_REF_KEY,
  UMAMI_BEFORE_SEND_NAME,
  UMAMI_SANITIZE_INLINE,
  analyticsBuildEnabled,
  buildEvent,
  captureAndStripEvalRefFromLocation,
  inferPublicEvent,
  sanitizeAnalyticsHref,
  sanitizeAnalyticsPayload,
  sourceSurfaceFromPath,
  trackerEnabled,
} from '../lib/analytics.contract.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

describe('public-estate analytics contract', { concurrency: false }, () => {
  it('enables the tracker only for production builds with a website id', () => {
    const id = '11111111-1111-4111-8111-111111111111'
    const prev = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
    delete process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
    try {
      assert.equal(analyticsBuildEnabled({}), false)
    } finally {
      if (prev === undefined) delete process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
      else process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID = prev
    }
    assert.equal(analyticsBuildEnabled({ NEXT_PUBLIC_UMAMI_WEBSITE_ID: id }), true)
    assert.equal(
      analyticsBuildEnabled({
        NEXT_PUBLIC_UMAMI_WEBSITE_ID: id,
        CONTEXT: 'deploy-preview',
      }),
      false
    )
    assert.equal(
      analyticsBuildEnabled({
        NEXT_PUBLIC_UMAMI_WEBSITE_ID: id,
        CONTEXT: 'production',
      }),
      true
    )
    assert.equal(trackerEnabled('localhost', { NEXT_PUBLIC_UMAMI_WEBSITE_ID: id }), false)
    assert.equal(
      trackerEnabled('opsdevco.de', {
        NEXT_PUBLIC_UMAMI_WEBSITE_ID: id,
        CONTEXT: 'production',
      }),
      true
    )
    assert.equal(
      trackerEnabled('analytics.opsdevco.de', { NEXT_PUBLIC_UMAMI_WEBSITE_ID: id }),
      false
    )
  })

  it('reads the website id from process.env when the passed object omits it', () => {
    const id = '11111111-1111-4111-8111-111111111111'
    const prev = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
    process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID = id
    try {
      assert.equal(analyticsBuildEnabled({}), true)
      assert.equal(trackerEnabled('opsdevco.de', {}), true)
    } finally {
      if (prev === undefined) delete process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
      else process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID = prev
    }
  })

  it('rejects forbidden and free-form event properties', () => {
    assert.equal(buildEvent('page_view', { product: 'repave' }), null)
    assert.equal(
      buildEvent('product_explore', {
        product: 'repave',
        source_surface: 'company_home',
        destination_product: 'repave',
        email: 'founder@example.com',
      }),
      null
    )
    assert.equal(
      buildEvent('product_explore', {
        product: 'repave',
        repository: 'opsdevcode/repave',
        source_surface: 'company_home',
        destination_product: 'repave',
      }),
      null
    )
    assert.equal(
      buildEvent('evaluation_submit', {
        product: 'repave',
        source_surface: 'waitlist',
        cta: 'evaluate',
        query: 'intent=evaluate&email=a@b.c',
      }),
      null
    )
    assert.equal(
      buildEvent('evaluation_submit', {
        product: 'company',
        source_surface: 'evaluate',
        cta: 'evaluate',
        request_ref: 'EVAL-20261201-5c7fb9',
      }),
      null
    )
    assert.equal(
      buildEvent('product_explore', {
        product: 'not-a-product',
        source_surface: 'company_home',
        destination_product: 'repave',
      }),
      null
    )
    assert.deepEqual(
      buildEvent('product_explore', {
        product: 'repave',
        source_surface: 'company_home',
        destination_product: 'repave',
      }),
      {
        name: 'product_explore',
        properties: {
          product: 'repave',
          source_surface: 'company_home',
          destination_product: 'repave',
        },
      }
    )
  })

  it('infers controlled events without copying query or link text', () => {
    assert.equal(sourceSurfaceFromPath('/'), 'company_home')
    assert.equal(sourceSurfaceFromPath('/products/repave'), 'products')
    assert.equal(sourceSurfaceFromPath('/labs/observe'), 'labs')
    assert.equal(sourceSurfaceFromPath('/labs/mint'), 'labs')
    const explore = inferPublicEvent('https://repave.opsdevco.de/', '/')
    assert.deepEqual(explore, {
      name: 'product_explore',
      properties: {
        product: 'repave',
        source_surface: 'company_home',
        destination_product: 'repave',
      },
    })
    const cta = inferPublicEvent(
      'https://repave.opsdevco.de/waitlist?intent=evaluate&email=hidden@example.com',
      '/products'
    )
    assert.deepEqual(cta, {
      name: 'evaluation_cta',
      properties: {
        product: 'repave',
        source_surface: 'products',
        cta: 'evaluate',
      },
    })
    assert.equal(JSON.stringify(cta).includes('hidden@example.com'), false)
    assert.equal(JSON.stringify(cta).includes('intent='), false)
    const talk = inferPublicEvent('https://calendly.com/eric-opsdevco/30min', '/about')
    assert.equal(talk?.name, 'evaluation_cta')
    assert.equal(talk?.properties.cta, 'contact')
    assert.equal(inferPublicEvent('https://github.com/opsdevcode/repave', '/'), null)
  })

  it('keeps production CSP and privacy copy aligned with first-party Umami', () => {
    const netlify = readFileSync(join(root, 'netlify.toml'), 'utf8')
    const privacy = readFileSync(join(root, 'src/app/privacy/page.tsx'), 'utf8')
    const layout = readFileSync(join(root, 'src/app/layout.tsx'), 'utf8')
    assert.match(netlify, /https:\/\/analytics\.opsdevco\.de/)
    assert.match(netlify, /connect-src 'self' https:\/\/analytics\.opsdevco\.de/)
    assert.match(privacy, /analytics\.opsdevco\.de/)
    assert.match(privacy, /not product evidence/)
    assert.match(layout, /UmamiTracker/)
    assert.match(layout, /GtmClicks/)
    assert.match(layout, /strategy="beforeInteractive"/)
    assert.match(layout, /UMAMI_SANITIZE_INLINE/)
    assert.doesNotMatch(privacy, /No analytics, no tracking pixels, no cookies/)
    const tracker = readFileSync(join(root, 'components/UmamiTracker.tsx'), 'utf8')
    assert.match(tracker, /captureAndStripEvalRefFromLocation/)
    assert.match(tracker, /data-before-send=\{UMAMI_BEFORE_SEND_NAME\}/)
    const captureIdx = tracker.indexOf('captureAndStripEvalRefFromLocation')
    const activeIdx = tracker.indexOf('setActive(trackerEnabled')
    assert.equal(captureIdx >= 0 && captureIdx < activeIdx, true)
  })

  it('strips evaluation refs from href, referrer, and payload data without dropping UTM', () => {
    assert.equal(
      sanitizeAnalyticsHref('/evaluate/feedback?ref=EVAL-20261201-5c7fb9'),
      '/evaluate/feedback'
    )
    assert.equal(
      sanitizeAnalyticsHref(
        '/evaluate/feedback?ref=EVAL-20261201-5c7fb9&utm_source=linkedin&utm_medium=organic_social'
      ),
      '/evaluate/feedback?utm_source=linkedin&utm_medium=organic_social'
    )
    assert.equal(
      sanitizeAnalyticsHref('/evaluate/thanks?kind=request'),
      '/evaluate/thanks?kind=request'
    )
    assert.equal(
      sanitizeAnalyticsHref('https://opsdevco.de/evaluate/feedback?ref=EVAL-20261201-5c7fb9'),
      'https://opsdevco.de/evaluate/feedback'
    )
    const payload = sanitizeAnalyticsPayload('event', {
      url: '/evaluate/feedback?ref=EVAL-20261201-5c7fb9',
      referrer: '/evaluate/thanks?kind=request&ref=EVAL-20261201-5c7fb9',
      data: { product: 'company', request_ref: 'EVAL-20261201-5c7fb9' },
    })
    assert.equal(payload?.url, '/evaluate/feedback')
    assert.equal(payload?.referrer, '/evaluate/thanks?kind=request')
    assert.equal('request_ref' in (payload?.data || {}), false)
    assert.equal(JSON.stringify(payload).includes('EVAL-'), false)
    const loc = { href: 'https://opsdevco.de/evaluate/feedback?ref=EVAL-20261201-aabbcc' }
    const hist = {
      state: null,
      replaceState(_s, _t, url) {
        loc.href = `https://opsdevco.de${url}`
      },
    }
    const store = new Map()
    const fakeStore = { setItem: (k, v) => store.set(k, v), getItem: (k) => store.get(k) }
    assert.equal(captureAndStripEvalRefFromLocation(loc, hist, fakeStore), true)
    assert.equal(store.get(EVAL_QUERY_REF_KEY), 'EVAL-20261201-aabbcc')
    assert.equal(loc.href.includes('ref='), false)
    assert.match(UMAMI_SANITIZE_INLINE, new RegExp(UMAMI_BEFORE_SEND_NAME))
    assert.match(UMAMI_SANITIZE_INLINE, /replaceState/)
    assert.doesNotMatch(UMAMI_SANITIZE_INLINE, /beforeInteractive/)
  })
})
