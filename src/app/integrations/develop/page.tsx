import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import { INTEGRATIONS_HREF } from '@/lib/integration-catalog'
import { MINT_INTEGRATION_AUTHORS_HREF } from '@/lib/mint-journey'
import {
  MINT_INTEGRATION_AUTHORING_URL,
  MINT_INTEGRATION_PROTOCOL_URL,
  MINT_REGISTRY_RELEASE_URL,
  MINT_REGISTRY_URL,
} from '@/lib/site'
import { MINT_REGISTRY_TAG } from '@/lib/mint-release'
import { pageMeta } from '@/lib/seo'

export const dynamic = 'force-static'

export const metadata: Metadata = pageMeta({
  title: 'Integration developer onboarding',
  description:
    'Contracts, Mint registry pins, and conformance paths for official, partner, and community integrations.',
  path: '/integrations/develop',
})

export default function IntegrationDevelopPage() {
  return (
    <PageFrame>
      <section className="section">
        <p className="rail-label">
          <Link href={INTEGRATIONS_HREF}>Integrations</Link> · Developers
        </p>
        <h1 className="page-title">Build on the contracts that already exist</h1>
        <p className="lede">
          Do not invent a second registry or SDK surface. Mint integrations use Integration Protocol
          v0, <code>mint.catalog-records/v0</code>, and digest pins in <code>mint.lock</code>.
          Platform compositions stay HTTP-first across independently released products. Private
          integrations stay out of this public catalog until they have a verified, public metadata
          record.
        </p>
        <h2>Classification</h2>
        <ul>
          <li>
            <strong>Official</strong> — OpsDevCode-maintained Mint wheels and documented platform
            compositions.
          </li>
          <li>
            <strong>Partner</strong> — Third-party maintainers with public verification evidence
            (listed when available).
          </li>
          <li>
            <strong>Community</strong> — Independently maintained integrations that publish catalog
            records conforming to Mint schemas.
          </li>
        </ul>
        <h2>Mint integrations</h2>
        <p>
          Author with the language reference, publish a GitHub Release wheel, and add or refresh
          records in{' '}
          <a href={MINT_REGISTRY_URL} target="_blank" rel="noopener noreferrer">
            mint-registry
          </a>{' '}
          (<a href={MINT_REGISTRY_RELEASE_URL} target="_blank" rel="noopener noreferrer">
            pin {MINT_REGISTRY_TAG}
          </a>
          ). Consumers cache records with <code>mint integrations update --registry</code> — that is
          not a network registry API.
        </p>
        <p className="cta-follow">
          <Link href={MINT_INTEGRATION_AUTHORS_HREF}>Mint integration authors journey</Link>
          {' · '}
          <a href={MINT_INTEGRATION_PROTOCOL_URL} target="_blank" rel="noopener noreferrer">
            Integration Protocol v0
          </a>
          {' · '}
          <a href={MINT_INTEGRATION_AUTHORING_URL} target="_blank" rel="noopener noreferrer">
            Authoring plus conformance
          </a>
        </p>
        <h2>Platform compositions</h2>
        <p>
          Cross-product wiring belongs in the internal integrations runtime or your own orchestration
          — not a hidden dependency between product binaries. Document compositions in{' '}
          <code>opsdevcode.integration-portfolio/v0</code> metadata when they are reproducible and
          public-safe. Products remain separately deployable.
        </p>
        <h2>Listing policy</h2>
        <p>
          Only integrations with verification metadata appear in the catalog. Planned connectors,
          roadmap placeholders, and private implementations are not listed. Capability claims must
          match shipped behavior.
        </p>
        <p className="cta-row">
          <Link className="btn primary" href={INTEGRATIONS_HREF}>
            Browse catalog
          </Link>
        </p>
      </section>
    </PageFrame>
  )
}