/** GTM public-estate analytics contract. Not product evidence. */

export const SCRIPT_URL = 'https://analytics.opsdevco.de/script.js'

export const EVENTS = Object.freeze([
  'product_explore',
  'proof_view',
  'evaluation_cta',
  'evaluation_start',
  'evaluation_submit',
])

export const PRODUCTS = Object.freeze(['company', 'mint', 'repave', 'overpass', 'toll', 'dispatch'])

export const SOURCE_SURFACES = Object.freeze([
  'company_home',
  'products',
  'product_home',
  'proof',
  'waitlist',
  'sibling_product',
  'other_public',
  'labs',
  'evaluate',
])

export const CTAS = Object.freeze(['explore', 'proof', 'evaluate', 'contact', 'waitlist'])

export const PROOF_TYPES = Object.freeze(['lifecycle', 'other'])

export const DESTINATION_PRODUCTS = Object.freeze(['repave', 'overpass', 'toll', 'dispatch'])

export const PROPERTY_KEYS = Object.freeze([
  'product',
  'source_surface',
  'cta',
  'proof_type',
  'destination_product',
])

export const FORBIDDEN_KEYS = Object.freeze([
  'email',
  'name',
  'phone',
  'repository',
  'repo',
  'token',
  'username',
  'organization',
  'ip',
  'query',
  'url',
  'href',
  'text',
  'value',
  'request_ref',
  'ref',
])

/** Window function name for Umami `data-before-send`. Must exist before script.js runs. */
export const UMAMI_BEFORE_SEND_NAME = 'opsdevcodeUmamiBeforeSend'

/** sessionStorage key for a legacy `?ref=` value captured before the query is stripped. */
export const EVAL_QUERY_REF_KEY = 'opsdevcode.eval.query_ref'

export const EVAL_REF_VALUE_RE = /EVAL-\d{8}-[0-9a-f]{6}/i
export const EVAL_REF_EXACT_RE = /^EVAL-\d{8}-[0-9a-f]{6}$/i

export const TRACKED_HOSTS = Object.freeze([
  'opsdevco.de',
  'www.opsdevco.de',
  'repave.opsdevco.de',
  'overpass.opsdevco.de',
  'toll.opsdevco.de',
  'dispatch.opsdevco.de',
])

export const ALLOWED_DOMAINS = TRACKED_HOSTS.filter((host) => host !== 'www.opsdevco.de')

const HOST_PRODUCT = Object.freeze({
  'repave.opsdevco.de': 'repave',
  'overpass.opsdevco.de': 'overpass',
  'toll.opsdevco.de': 'toll',
  'dispatch.opsdevco.de': 'dispatch',
})

const WEBSITE_ID_RE =
  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/

export function allowedDomainsAttr() {
  return ALLOWED_DOMAINS.join(',')
}

export function analyticsBuildEnabled(env = process.env) {
  // Prefer an explicit env object (tests). Fall back to a direct
  // `process.env.NEXT_PUBLIC_*` member access so Next.js inlines the
  // production UUID into the client bundle. Indirect `env.NEXT_PUBLIC_*`
  // is not replaced and is empty in the browser, which skipped the tracker
  // even when the ID was baked into UmamiTracker.
  const websiteId = String(
    env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || ''
  ).trim()
  if (!websiteId || !WEBSITE_ID_RE.test(websiteId)) return false
  const context = String(env.CONTEXT || env.NEXT_PUBLIC_NETLIFY_CONTEXT || '')
  if (context && context !== 'production') return false
  return true
}

export function trackerEnabled(hostname, env = process.env) {
  const host = String(hostname || '')
    .split(':')[0]
    .toLowerCase()
  return analyticsBuildEnabled(env) && TRACKED_HOSTS.includes(host)
}

export function sourceSurfaceFromPath(pathname) {
  const path = String(pathname || '')
  if (path === '/' || path === '') return 'company_home'
  if (path === '/products' || path.startsWith('/products/')) return 'products'
  if (path === '/labs' || path.startsWith('/labs/')) return 'labs'
  if (path === '/evaluate' || path.startsWith('/evaluate/')) return 'evaluate'
  return 'other_public'
}

function allowedValue(key, value) {
  if (key === 'product') return PRODUCTS.includes(value)
  if (key === 'source_surface') return SOURCE_SURFACES.includes(value)
  if (key === 'cta') return CTAS.includes(value)
  if (key === 'proof_type') return PROOF_TYPES.includes(value)
  if (key === 'destination_product') return DESTINATION_PRODUCTS.includes(value)
  return false
}

/** @param {string} name @param {Record<string, string>} [properties] */
export function buildEvent(name, properties) {
  if (!EVENTS.includes(name)) return null
  const out = {}
  for (const [key, value] of Object.entries(properties || {})) {
    if (FORBIDDEN_KEYS.includes(key) || !PROPERTY_KEYS.includes(key)) return null
    if (typeof value !== 'string' || !allowedValue(key, value)) return null
    out[key] = value
  }
  return { name, properties: out }
}

function waitlistProduct(raw) {
  return DESTINATION_PRODUCTS.includes(raw) ? raw : 'repave'
}

export function stripEvalRefParams(params) {
  const drop = []
  params.forEach((value, key) => {
    if (key === 'ref' || key === 'request_ref' || EVAL_REF_VALUE_RE.test(String(value))) {
      drop.push(key)
    }
  })
  drop.forEach((key) => params.delete(key))
  return params
}

export function sanitizeAnalyticsHref(raw, base = 'https://opsdevco.de') {
  if (typeof raw !== 'string' || !raw) return raw
  try {
    const absolute = /^(https?:)?\/\//i.test(raw) || raw.includes('://')
    const url = absolute ? new URL(raw) : new URL(raw, base)
    stripEvalRefParams(url.searchParams)
    if (absolute) {
      return url.hash
        ? `${url.origin}${url.pathname}${url.search}${url.hash}`
        : `${url.origin}${url.pathname}${url.search}`
    }
    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return raw.replace(EVAL_REF_VALUE_RE, '')
  }
}

export function sanitizeAnalyticsPayload(_type, payload) {
  if (!payload || typeof payload !== 'object') return payload
  const next = { ...payload }
  if (typeof next.url === 'string') next.url = sanitizeAnalyticsHref(next.url)
  if (typeof next.referrer === 'string') next.referrer = sanitizeAnalyticsHref(next.referrer)
  if (next.data && typeof next.data === 'object' && !Array.isArray(next.data)) {
    const data = { ...next.data }
    for (const key of Object.keys(data)) {
      if (
        FORBIDDEN_KEYS.includes(key) ||
        key === 'ref' ||
        key === 'request_ref' ||
        EVAL_REF_VALUE_RE.test(String(data[key]))
      ) {
        delete data[key]
      }
    }
    next.data = data
  }
  return next
}

export function captureAndStripEvalRefFromLocation(
  loc = typeof globalThis !== 'undefined' ? globalThis.location : undefined,
  hist = typeof globalThis !== 'undefined' ? globalThis.history : undefined,
  store = typeof globalThis !== 'undefined' ? globalThis.sessionStorage : undefined
) {
  if (!loc || typeof loc.href !== 'string') return false
  try {
    const url = new URL(loc.href)
    const fromRef = String(url.searchParams.get('ref') || '').trim()
    if (EVAL_REF_EXACT_RE.test(fromRef) && store && typeof store.setItem === 'function') {
      store.setItem(EVAL_QUERY_REF_KEY, fromRef)
    }
    const before = url.search
    stripEvalRefParams(url.searchParams)
    if (url.search === before) return false
    if (hist && typeof hist.replaceState === 'function') {
      hist.replaceState(hist.state, '', `${url.pathname}${url.search}${url.hash}`)
    }
    return true
  } catch {
    return false
  }
}

/**
 * Blocking IIFE for Next.js `strategy="beforeInteractive"`. Runs during HTML parse,
 * before Umami script.js. Keep self-contained (no imports).
 */
export const UMAMI_SANITIZE_INLINE = `(function(){try{var k=${JSON.stringify(EVAL_QUERY_REF_KEY)};var re=/^EVAL-\\d{8}-[0-9a-f]{6}$/i;var u=new URL(location.href);var r=String(u.searchParams.get("ref")||"").trim();if(re.test(r)){try{sessionStorage.setItem(k,r)}catch(e){}}var dirty=u.searchParams.has("ref")||u.searchParams.has("request_ref");if(dirty){u.searchParams.delete("ref");u.searchParams.delete("request_ref");history.replaceState(history.state,"",u.pathname+u.search+u.hash)}}catch(e){}function scrub(s){if(!s||typeof s!=="string")return s;try{var abs=/^(https?:)?\\/\\//i.test(s)||s.indexOf("://")!==-1;var url=abs?new URL(s):new URL(s,"https://opsdevco.de");url.searchParams.delete("ref");url.searchParams.delete("request_ref");var drop=[];url.searchParams.forEach(function(v,key){if(/EVAL-\\d{8}-[0-9a-f]{6}/i.test(String(v)))drop.push(key)});drop.forEach(function(key){url.searchParams.delete(key)});return abs?url.origin+url.pathname+url.search+url.hash:url.pathname+url.search+url.hash}catch(e){return s.replace(/EVAL-\\d{8}-[0-9a-f]{6}/ig,"")}}window[${JSON.stringify(UMAMI_BEFORE_SEND_NAME)}]=function(type,payload){if(!payload||typeof payload!=="object")return payload;if(typeof payload.url==="string")payload.url=scrub(payload.url);if(typeof payload.referrer==="string")payload.referrer=scrub(payload.referrer);if(payload.data&&typeof payload.data==="object"){delete payload.data.ref;delete payload.data.request_ref}return payload}})();`

export function inferPublicEvent(href, pathname) {
  const sourceSurface = sourceSurfaceFromPath(pathname)
  let url
  try {
    url = new URL(href, 'https://opsdevco.de')
  } catch {
    return null
  }

  if (url.protocol === 'mailto:') {
    return buildEvent('evaluation_cta', {
      product: 'company',
      source_surface: sourceSurface,
      cta: 'contact',
    })
  }

  if (url.hostname === 'calendly.com') {
    return buildEvent('evaluation_cta', {
      product: 'company',
      source_surface: sourceSurface,
      cta: 'contact',
    })
  }

  if (url.pathname === '/evaluate' || url.pathname.startsWith('/evaluate/')) {
    return buildEvent('evaluation_cta', {
      product: 'company',
      source_surface: sourceSurface,
      cta: 'evaluate',
    })
  }

  if (url.hostname === 'repave.opsdevco.de' && url.pathname.startsWith('/waitlist')) {
    const product = waitlistProduct(url.searchParams.get('product') || 'repave')
    const cta = url.searchParams.get('intent') === 'evaluate' ? 'evaluate' : 'waitlist'
    return buildEvent('evaluation_cta', {
      product,
      source_surface: sourceSurface,
      cta,
    })
  }

  const destination = HOST_PRODUCT[url.hostname]
  if (!destination) return null
  return buildEvent('product_explore', {
    product: destination,
    source_surface: sourceSurface,
    destination_product: destination,
  })
}
