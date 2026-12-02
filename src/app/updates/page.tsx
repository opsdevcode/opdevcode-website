import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import { ProductMark } from '@/components/BrandMark'
import ProductSiteLink from '@/components/ProductSiteLink'
import { pageMeta } from '@/lib/seo'
import {
  DIRECTION_HREF,
  EVALUATE_HREF,
  PUBLIC_DIRECTION_FAMILIES,
  PUBLIC_UPDATES,
  UPDATES_HREF,
} from '@/lib/public-direction'

export const dynamic = 'force-static'

export const metadata: Metadata = pageMeta({
  title: 'Updates',
  description:
    'Sequenced public facts about OpsDevCode product families. Not a blog and not a schedule. Unpublished work is not listed.',
  path: UPDATES_HREF,
})

function familyName(slug: (typeof PUBLIC_DIRECTION_FAMILIES)[number]['slug']) {
  return PUBLIC_DIRECTION_FAMILIES.find((family) => family.slug === slug)?.name ?? slug
}

export default function UpdatesPage() {
  return (
    <PageFrame>
      <section className="section">
        <p className="rail-label">Updates</p>
        <h1 className="page-title">Public updates</h1>
        <p className="lede">
          Sequenced facts about published surfaces. This is not a blog. There is no calendar. There
          was no company blog to extend; this route is the public update list.
        </p>
        <p className="cta-row">
          <Link className="btn primary" href={DIRECTION_HREF}>
            Direction
          </Link>
          <Link className="btn" href={EVALUATE_HREF}>
            Evaluate
          </Link>
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Published facts</h2>
        <ol className="principle-rows update-list">
          {PUBLIC_UPDATES.map((update) => (
            <li key={update.id}>
              <span>{update.sequence} /</span>
              <div>
                <h3>{update.title}</h3>
                <p>{update.summary}</p>
                <p className="update-families">
                  {update.families.map((slug) => (
                    <span key={slug} className="update-family">
                      <ProductMark slug={slug} className="update-family-mark" />
                      {familyName(slug)}
                    </span>
                  ))}
                </p>
                <p>
                  <ProductSiteLink href={update.href}>{update.hrefLabel}</ProductSiteLink>
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="note" style={{ marginTop: 'var(--space-24)' }}>
          Availability labels live on <Link href={DIRECTION_HREF}>Direction</Link>. Guided
          evaluation stays on <Link href={EVALUATE_HREF}>Evaluate</Link>.
        </p>
      </section>
    </PageFrame>
  )
}
