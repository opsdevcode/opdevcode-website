import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import IntegrationCatalogDirectory from '@/components/IntegrationCatalogDirectory'
import {
  INTEGRATION_CATALOG,
  INTEGRATION_ENTRIES,
  INTEGRATIONS_DEVELOP_HREF,
} from '@/lib/integration-catalog'
import { MINT_REGISTRY_RELEASE_URL, MINT_REGISTRY_URL } from '@/lib/site'
import { pageMeta } from '@/lib/seo'

export const dynamic = 'force-static'

export const metadata: Metadata = pageMeta({
  title: 'Integrations',
  description:
    'Searchable catalog of verified Mint integrations and OpsDevCode platform compositions. Independent products; optional connections.',
  path: '/integrations',
})

export default function IntegrationsPage() {
  const pin = INTEGRATION_CATALOG.mintRegistryPin
  return (
    <PageFrame>
      <section className="section">
        <p className="rail-label">Integration ecosystem</p>
        <h1 className="page-title">Integrations that ship, not a slide of logos</h1>
        <p className="lede">
          This directory lists integrations with reproducible metadata only. Mint records come from
          pinned <code>mint-registry</code> snapshots — not a hosted registry service, not{' '}
          <code>/releases/latest</code>, and not PyPI. Platform compositions show how independently
          released products can work together without mandatory coupling.
        </p>
        <p className="cta-row">
          <Link className="btn primary" href={INTEGRATIONS_DEVELOP_HREF}>
            Build an integration
          </Link>
        </p>
        <p className="cta-follow">
          <a href={MINT_REGISTRY_RELEASE_URL} target="_blank" rel="noopener noreferrer">
            mint-registry {pin.tag}
          </a>
          {' · '}
          <a href={MINT_REGISTRY_URL} target="_blank" rel="noopener noreferrer">
            Registry repository
          </a>
        </p>
        <IntegrationCatalogDirectory entries={INTEGRATION_ENTRIES} />
      </section>
    </PageFrame>
  )
}