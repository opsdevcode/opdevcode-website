import type { ProductSlug } from '@/lib/products'
import { SITE_URL } from '@/lib/site'

/** Shared ecosystem navigation contract (hardcoded; no live nav service). */
export const ECOSYSTEM_CONTRACT_VERSION = '2026-12-08.1'
export const ECOSYSTEM_COMPANY_URL = SITE_URL
export const ECOSYSTEM_PRODUCTS_DIRECTORY_URL = `${SITE_URL}/products`
export const ECOSYSTEM_GUIDED_EVALUATION_URL = `${SITE_URL}/evaluate`

export type EcosystemProductLink = {
  slug: ProductSlug
  name: string
  /** Dedicated product website (docs host for Mint). */
  siteUrl: string
  /** Company-site product overview. */
  overviewPath: `/products/${ProductSlug}`
  overviewUrl: string
}

const overviewPath = (slug: ProductSlug): `/products/${ProductSlug}` => `/products/${slug}`

export const ECOSYSTEM_PRODUCTS: readonly EcosystemProductLink[] = [
  {
    slug: 'repave',
    name: 'Repave',
    siteUrl: 'https://repave.opsdevco.de',
    overviewPath: overviewPath('repave'),
    overviewUrl: `${SITE_URL}/products/repave`,
  },
  {
    slug: 'overpass',
    name: 'Overpass',
    siteUrl: 'https://overpass.opsdevco.de',
    overviewPath: overviewPath('overpass'),
    overviewUrl: `${SITE_URL}/products/overpass`,
  },
  {
    slug: 'toll',
    name: 'Toll',
    siteUrl: 'https://toll.opsdevco.de',
    overviewPath: overviewPath('toll'),
    overviewUrl: `${SITE_URL}/products/toll`,
  },
  {
    slug: 'dispatch',
    name: 'Dispatch',
    siteUrl: 'https://dispatch.opsdevco.de',
    overviewPath: overviewPath('dispatch'),
    overviewUrl: `${SITE_URL}/products/dispatch`,
  },
  {
    slug: 'mint',
    name: 'Mint',
    siteUrl: 'https://mint.opsdevco.de',
    overviewPath: overviewPath('mint'),
    overviewUrl: `${SITE_URL}/products/mint`,
  },
  {
    slug: 'lantern',
    name: 'Lantern',
    siteUrl: 'https://lantern.opsdevco.de',
    overviewPath: overviewPath('lantern'),
    overviewUrl: `${SITE_URL}/products/lantern`,
  },
] as const

export function ecosystemProduct(slug: ProductSlug): EcosystemProductLink | undefined {
  return ECOSYSTEM_PRODUCTS.find((item) => item.slug === slug)
}

export function ecosystemProductSiteUrl(slug: ProductSlug): string {
  const item = ecosystemProduct(slug)
  if (!item) {
    throw new Error(`unknown ecosystem product slug: ${slug}`)
  }
  return item.siteUrl
}

export function relatedEcosystemProducts(slug: ProductSlug): EcosystemProductLink[] {
  return ECOSYSTEM_PRODUCTS.filter((item) => item.slug !== slug)
}
