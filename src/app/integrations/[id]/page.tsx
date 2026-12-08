import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageFrame from '@/components/PageFrame'
import {
  INTEGRATION_ENTRIES,
  INTEGRATIONS_DEVELOP_HREF,
  INTEGRATIONS_HREF,
  formatLabel,
  integrationById,
} from '@/lib/integration-catalog'
import { pageMeta } from '@/lib/seo'

export const dynamic = 'force-static'

export function generateStaticParams() {
  return INTEGRATION_ENTRIES.map((entry) => ({ id: entry.id }))
}

type PageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const entry = integrationById(id)
  if (!entry) return {}
  return pageMeta({
    title: entry.name,
    description: entry.summary,
    path: `${INTEGRATIONS_HREF}/${entry.id}`,
  })
}

export default async function IntegrationDetailPage({ params }: PageProps) {
  const { id } = await params
  const entry = integrationById(id)
  if (!entry) notFound()

  return (
    <PageFrame>
      <section className="section integration-detail">
        <p className="rail-label">
          <Link href={INTEGRATIONS_HREF}>Integrations</Link> · {formatLabel(entry.kind)}
        </p>
        <h1 className="page-title">{entry.name}</h1>
        <p className="integration-detail__meta">
          <span className={`integration-badge integration-badge--${entry.classification}`}>
            {formatLabel(entry.classification)}
          </span>
          <span className="integration-badge">{formatLabel(entry.maturity)}</span>
          <span className="integration-badge">{formatLabel(entry.verification)}</span>
          <span className="integration-badge">{formatLabel(entry.verification_status)}</span>
          {entry.productNative ? (
            <span className="integration-badge integration-badge--product-native">
              Product native
            </span>
          ) : null}
        </p>
        <p className="lede">{entry.summary}</p>
        <dl className="integration-detail__facts">
          <div>
            <dt>Maintainer</dt>
            <dd>
              {entry.maintainer.url ? (
                <a href={entry.maintainer.url}>{entry.maintainer.name}</a>
              ) : (
                entry.maintainer.name
              )}
            </dd>
          </div>
          <div>
            <dt>OpsDevCode products</dt>
            <dd>{entry.products.map((item) => formatLabel(item)).join(', ')}</dd>
          </div>
          <div>
            <dt>Categories</dt>
            <dd>{entry.categories.map((item) => formatLabel(item)).join(', ')}</dd>
          </div>
          {entry.technologies.length > 0 ? (
            <div>
              <dt>Technologies</dt>
              <dd>{entry.technologies.map((item) => formatLabel(item)).join(', ')}</dd>
            </div>
          ) : null}
          {entry.mintIdentity ? (
            <div>
              <dt>Mint identity</dt>
              <dd>
                <code>{entry.mintIdentity}</code>
              </dd>
            </div>
          ) : null}
        </dl>
        {entry.evidence && entry.evidence.length > 0 ? (
          <>
            <h2>Verification evidence</h2>
            <ul>
              {entry.evidence.map((item) => (
                <li key={`${item.kind}:${item.ref}`}>
                  <strong>{item.label}</strong> — <code>{item.ref}</code> ({formatLabel(item.kind)})
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <h2>Supported capabilities</h2>
        <ul>
          {entry.capabilities.map((cap) => (
            <li key={cap}>
              <code>{cap}</code>
            </li>
          ))}
        </ul>
        {entry.targetKinds && entry.targetKinds.length > 0 ? (
          <>
            <h2>Target kinds</h2>
            <ul>
              {entry.targetKinds.map((kind) => (
                <li key={kind}>
                  <code>{kind}</code>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {entry.docs && entry.docs.length > 0 ? (
          <>
            <h2>Documentation</h2>
            <ul>
              {entry.docs.map((link) => (
                <li key={link.url}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {entry.install && entry.install.length > 0 ? (
          <>
            <h2>Installation and pins</h2>
            <ul>
              {entry.install.map((link) => (
                <li key={link.url}>
                  <a href={link.url}>{link.label}</a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <p className="cta-row">
          <Link
            className="btn primary"
            href={entry.developerOnboardingHref ?? INTEGRATIONS_DEVELOP_HREF}
          >
            Developer onboarding
          </Link>
          <Link className="btn" href={INTEGRATIONS_HREF}>
            Back to catalog
          </Link>
        </p>
      </section>
    </PageFrame>
  )
}
