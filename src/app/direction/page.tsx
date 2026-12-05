import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import { ProductMark } from '@/components/BrandMark'
import ProductSiteLink from '@/components/ProductSiteLink'
import { pageMeta } from '@/lib/seo'
import {
  AVAILABILITY_LADDER,
  DIRECTION_HREF,
  EVALUATE_HREF,
  PUBLIC_DIRECTION_FAMILIES,
  PUBLIC_MINT_SPECMINT_ALLOWLIST,
  TALK_HREF,
  UPDATES_HREF,
  availabilityLabel,
} from '@/lib/public-direction'

export const dynamic = 'force-static'

export const metadata: Metadata = pageMeta({
  title: 'Direction',
  description:
    'Public availability for Mint, Repave, Overpass, Toll, Dispatch, and Lantern. Labeled from published surfaces, not a schedule. Unpublished work is not listed.',
  path: DIRECTION_HREF,
})

export default function DirectionPage() {
  return (
    <PageFrame>
      <section className="section">
        <p className="rail-label">Direction</p>
        <h1 className="page-title">What is public now</h1>
        <p className="lede">
          Availability for Mint, Repave, Overpass, Toll, and Dispatch. Labeled from published
          surfaces. There is no mandatory first product and no required sequence. Products ship on
          their own cycle. A platform milestone is not a synchronized product release. This page is not a
          schedule. Unpublished work is not listed. Product pages still use maturity labels; this
          page uses the public availability ladder.
        </p>
        <p className="cta-row">
          <Link className="btn primary" href={EVALUATE_HREF}>
            Evaluate
          </Link>
          <Link className="btn" href={UPDATES_HREF}>
            Updates
          </Link>
        </p>
      </section>

      <section className="section">
        <h2 className="section-title">Availability</h2>
        <p className="note">
          Only states assigned to a public family. No family is verified public or generally
          available.
        </p>
        <ol className="principle-rows">
          {AVAILABILITY_LADDER.filter((entry) => entry.inUse).map((entry, index) => (
            <li key={entry.state}>
              <span>{String(index + 1).padStart(2, '0')} /</span>
              <div>
                <h3>{entry.label}</h3>
                <p>{entry.meaning}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2 className="section-title">Five product families</h2>
        <div className="compare-wrap">
          <table className="compare">
            <caption className="visually-hidden">Public availability by product family</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className="visually-hidden">Dimension</span>
                </th>
                {PUBLIC_DIRECTION_FAMILIES.map((family) => (
                  <th key={family.slug} scope="col">
                    <span className="compare-product">
                      <ProductMark slug={family.slug} className="compare-product-mark" />
                      {family.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Availability</th>
                {PUBLIC_DIRECTION_FAMILIES.map((family) => (
                  <td key={family.slug}>
                    {availabilityLabel(family.availability)}. {family.availabilityNote}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Public now</th>
                {PUBLIC_DIRECTION_FAMILIES.map((family) => (
                  <td key={family.slug}>
                    <ul className="direction-compact-list">
                      {family.publicNow.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Not claimed</th>
                {PUBLIC_DIRECTION_FAMILIES.map((family) => (
                  <td key={family.slug}>
                    <ul className="direction-compact-list">
                      {family.notClaimed.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Next step</th>
                {PUBLIC_DIRECTION_FAMILIES.map((family) => (
                  <td key={family.slug}>
                    <ProductSiteLink href={family.nextStepHref}>
                      {family.nextStepLabel}
                    </ProductSiteLink>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <div className="compare-stack">
          {PUBLIC_DIRECTION_FAMILIES.map((family) => (
            <article key={family.slug} className="compare-band">
              <h2>
                <span className="compare-product">
                  <ProductMark slug={family.slug} className="compare-product-mark" />
                  {family.name}
                </span>
              </h2>
              <p className="direction-domain">{family.domain}</p>
              <dl>
                <div>
                  <dt>Availability</dt>
                  <dd>
                    {availabilityLabel(family.availability)}. {family.availabilityNote}
                  </dd>
                </div>
                <div>
                  <dt>Public now</dt>
                  <dd>
                    <ul className="direction-compact-list">
                      {family.publicNow.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Not claimed</dt>
                  <dd>
                    <ul className="direction-compact-list">
                      {family.notClaimed.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Next step</dt>
                  <dd>
                    <ProductSiteLink href={family.nextStepHref}>
                      {family.nextStepLabel}
                    </ProductSiteLink>
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Mint and SpecMint</h2>
        <p className="note">
          Only the facts below are public for those names. Hosted SpecMint is not a customer SKU.
        </p>
        <dl className="faq-list">
          {PUBLIC_MINT_SPECMINT_ALLOWLIST.map((fact) => (
            <div className="faq-item" key={fact.id}>
              <dt>{fact.title}</dt>
              <dd>
                {fact.body}
                {fact.href && fact.hrefLabel ? (
                  <>
                    {' '}
                    <ProductSiteLink href={fact.href}>{fact.hrefLabel}</ProductSiteLink>
                  </>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <h2 className="section-title">What this page is not</h2>
        <ul className="access-list">
          <li>
            <strong>Not a schedule</strong>
            <span>There are no dates, quarters, or unpublished work items.</span>
          </li>
          <li>
            <strong>Not a blog</strong>
            <span>
              Sequenced public facts live on <Link href={UPDATES_HREF}>Updates</Link>.
            </span>
          </li>
          <li>
            <strong>Not a new evaluation door</strong>
            <span>
              Guided evaluation stays on <Link href={EVALUATE_HREF}>Evaluate</Link>. This page does
              not add a form.
            </span>
          </li>
        </ul>
        <p className="cta-follow">
          <a href={TALK_HREF} target="_blank" rel="noopener noreferrer">
            Talk to OpsDevCode
          </a>
        </p>
      </section>
    </PageFrame>
  )
}
