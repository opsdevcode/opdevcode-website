import { MINT_ACTION_TAG, MINT_GITHUB_TAG, MINT_REGISTRY_TAG } from '@/lib/mint-release'

export const SITE_URL = 'https://opsdevco.de'
export const CALENDLY_URL = 'https://calendly.com/eric-opsdevco/30min'
export const CONTACT_EMAIL = 'eric@opsdevco.de'

export const PRODUCT_URLS = {
  repave: 'https://repave.opsdevco.de',
  overpass: 'https://overpass.opsdevco.de',
  toll: 'https://toll.opsdevco.de',
  dispatch: 'https://dispatch.opsdevco.de',
} as const

/** Dedicated product hosts that currently answer GET. Dead hosts must not be linked from the company site. */
/**
 * Intended Lantern host. Not in PRODUCT_URLS: DNS and TLS are not activated,
 * and this site must not link a host that does not answer GET.
 * Public page until then: https://opsdevco.de/lantern
 */
export const LANTERN_HOST = 'https://lantern.opsdevco.de'

export const PRODUCT_HOST_LIVE: Record<keyof typeof PRODUCT_URLS, boolean> = {
  repave: true,
  overpass: true,
  toll: true,
  dispatch: true,
}

export function productSiteHref(slug: keyof typeof PRODUCT_URLS): string {
  if (PRODUCT_HOST_LIVE[slug]) {
    return PRODUCT_URLS[slug]
  }
  return `/products/${slug}`
}

export const REPAVE_URL = PRODUCT_URLS.repave
export const REPAVE_PROOF_URL = `${REPAVE_URL}/proof`
export const REPAVE_WAITLIST_URL = `${REPAVE_URL}/waitlist`
export const REPAVE_EVALUATE_URL = `${REPAVE_WAITLIST_URL}?intent=evaluate`
export const CONVERGENCE_URL = 'https://github.com/opsdevcode/convergence'
export const GITHUB_ORG_URL = 'https://github.com/opsdevcode'

export const MINT_LANGUAGE_URL = 'https://github.com/opsdevcode/specmint-language'
export const MINT_REGISTRY_URL = 'https://github.com/opsdevcode/mint-registry'
export const MINT_REGISTRY_RELEASE_URL = `${MINT_REGISTRY_URL}/releases/tag/${MINT_REGISTRY_TAG}`
export const SPECMINT_PLATFORM_URL = 'https://github.com/opsdevcode/specmint-platform'
/**
 * Company Mint briefing. Do not advertise https://mint.opsdevco.de — that host
 * currently presents a TLS name mismatch. Public Mint stays on this site.
 */
export const MINT_SITE_URL = '/products/mint'
export const MINT_LAB_HREF = '/labs/mint'
export const MINT_ISSUES_URL = `${MINT_LANGUAGE_URL}/issues`
export const MINT_DOCS_URL = MINT_SITE_URL
export const MINT_QUICKSTART_URL = '/products/mint/get-started'
export const MINT_COMMUNITY_URL = MINT_ISSUES_URL
export const MINT_REFERENCE_URL = MINT_LANGUAGE_URL
export const MINT_INTEGRATION_AUTHORING_URL = MINT_LANGUAGE_URL
export const MINT_INTEGRATION_PROTOCOL_URL = MINT_LANGUAGE_URL
export const MINT_ACTION_URL = 'https://github.com/opsdevcode/mint-action'
export const MINT_ACTION_RELEASE_URL = `${MINT_ACTION_URL}/releases/tag/${MINT_ACTION_TAG}`
export const MINT_STARTER_URL = 'https://github.com/opsdevcode/mint-starter'
export const MINT_RELEASE_URL = `${MINT_LANGUAGE_URL}/releases/tag/${MINT_GITHUB_TAG}`

export const SITE_TITLE = 'OpsDevCode'
export const SITE_TAGLINE = 'Infrastructure for modern engineering organizations.'
export const SITE_SHARE_TITLE = `OpsDevCode — ${SITE_TAGLINE.replace(/\.$/, '')}`
export const COMPANY_MARK_SRC = '/brand/mark-opsdevcode.svg'
export const COMPANY_LOCKUP_SRC = '/brand/lockup-opsdevcode.svg'
export const COMPANY_LOGO_SRC = '/brand/favicon-opsdevcode.svg'
export const COMPANY_BANNER_SRC = '/brand/og-opsdevcode.png'
export const COMPANY_APPLE_ICON_SRC = '/brand/github-avatar-opsdevcode.png'

/** Official product marks — files in public/brand/, not a second drawing. */
export const PRODUCT_MARK_SRC = {
  mint: '/brand/mark-mint.svg',
  repave: '/brand/mark-repave.svg',
  overpass: '/brand/mark-overpass.svg',
  toll: '/brand/mark-toll.svg',
  dispatch: '/brand/mark-dispatch.svg',
} as const

export const SITE_DESCRIPTION =
  'OpsDevCode is the company. OpsDevCode Platform is the modular offering: define an outcome, govern the change, and verify the result — starting with Mint or the domain product that owns the problem in front of you.'

export function waitlistUrl(product: keyof typeof PRODUCT_URLS): string {
  if (product === 'repave') {
    return REPAVE_WAITLIST_URL
  }
  return `${REPAVE_WAITLIST_URL}?product=${product}`
}
