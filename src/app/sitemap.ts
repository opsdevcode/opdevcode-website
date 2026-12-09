import type { MetadataRoute } from 'next'
import { serviceSlugs } from '@/lib/services-detail'
import { products, productSlugs } from '@/lib/products'
import { INTEGRATION_ENTRIES } from '@/lib/integration-catalog'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const pages = [
    '',
    '/about',
    '/approach',
    '/architecture',
    '/direction',
    '/updates',
    '/labs',
    '/labs/create',
    '/labs/observe',
    '/labs/reclaim',
    '/labs/mint',
    '/labs/repave-evaluation',
    '/evaluate',
    '/evaluate/thanks',
    '/evaluate/feedback',
    '/products',
    '/integrations',
    '/integrations/develop',
    ...INTEGRATION_ENTRIES.map((entry) => `/integrations/${entry.id}`),
    '/products/mint/platform-teams',
    '/products/mint/developers',
    '/products/mint/integration-authors',
    '/products/mint/get-started',
    '/repave',
    '/services',
    '/privacy',
    '/security',
    ...productSlugs.map((slug) => `/products/${slug}`),
    ...serviceSlugs.map((slug) => `/services/${slug}`),
  ]
  const companyPages = pages.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }))
  const productHosts = products
    .filter((product) => product.publicUrl.startsWith('http'))
    .map((product) => ({
      url: `${product.publicUrl}/`,
      lastModified,
    }))
  return [...companyPages, ...productHosts]
}
