import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import Reveal from '@/components/Reveal'
import ProductCard from '@/components/ProductCard'
import PlatformWorkbench from '@/components/home/PlatformWorkbench'
import { products, type ProductSlug } from '@/lib/products'
import { ADOPTION_PATHS } from '@/lib/adoption-paths'
import {
  COMPANY_NAME,
  RELEASE_PHILOSOPHY,
  HEADLINE,
  PLATFORM_NAME,
  SUPPORTING,
  SUPPORTING_HEADLINE,
} from '@/lib/platform'
import ProductSiteLink from '@/components/ProductSiteLink'
import { ECOSYSTEM_PRODUCTS } from '@/lib/ecosystem'
import {
  CALENDLY_URL,
  COMPANY_BANNER_SRC,
  COMPANY_LOGO_SRC,
  CONVERGENCE_URL,
  CONTACT_EMAIL,
  PRODUCT_URLS,
  REPAVE_URL,
  SITE_DESCRIPTION,
  SITE_SHARE_TITLE,
  SITE_URL,
} from '@/lib/site'

const shareTitle = SITE_SHARE_TITLE
const socialPreviewImage = COMPANY_BANNER_SRC

export const metadata: Metadata = {
  title: { absolute: 'OpsDevCode' },
  description: SITE_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: shareTitle,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    type: 'website',
    images: [
      {
        url: socialPreviewImage,
        width: 1200,
        height: 630,
        alt: shareTitle,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description: SITE_DESCRIPTION,
    images: [socialPreviewImage],
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'OpsDevCode',
      url: SITE_URL,
      email: CONTACT_EMAIL,
      logo: `${SITE_URL}${COMPANY_LOGO_SRC}`,
      founder: {
        '@type': 'Person',
        name: 'Eric Skaggs',
        url: 'https://www.linkedin.com/in/erskaggs/',
      },
      sameAs: ['https://github.com/opsdevcode', REPAVE_URL],
      description: SITE_DESCRIPTION,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'OpsDevCode',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Mint',
      applicationCategory: 'DeveloperApplication',
      url: `${SITE_URL}/products/mint`,
      description: 'Governed automation language.',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Repave',
      applicationCategory: 'DeveloperApplication',
      url: REPAVE_URL,
      description: 'Governed software delivery.',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Overpass',
      applicationCategory: 'DeveloperApplication',
      url: PRODUCT_URLS.overpass,
      description: 'Infrastructure state and relationships.',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Toll',
      applicationCategory: 'DeveloperApplication',
      url: PRODUCT_URLS.toll,
      description: 'Engineering economics.',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Dispatch',
      applicationCategory: 'DeveloperApplication',
      url: PRODUCT_URLS.dispatch,
      description: 'Governed intent and action.',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Lantern',
      applicationCategory: 'DeveloperApplication',
      url: 'https://lantern.opsdevco.de',
      description:
        'Engineering intelligence. Emerging. Fixture demonstration only. Model execution unverified.',
    },
  ],
}

const portfolioCopy: Record<ProductSlug, { title: string }> = {
  mint: { title: 'Governed automation language.' },
  repave: { title: 'Governed software delivery.' },
  overpass: { title: 'Infrastructure state and relationships.' },
  toll: { title: 'Engineering economics.' },
  dispatch: { title: 'Governed intent and action.' },
  lantern: { title: 'Engineering intelligence.' },
}

const whyProductJobs: Record<ProductSlug, string> = {
  mint: 'Governed automation language.',
  repave: 'Governed software delivery.',
  overpass: 'Infrastructure state and relationships.',
  toll: 'Engineering economics.',
  dispatch: 'Intent and governed action.',
  lantern: 'Evidence across domains. Not a coding assistant.',
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <PageFrame home>
        <section className="home-hero-dual" aria-labelledby="home-thesis">
          <div className="home-hero-split">
            <div className="home-hero-copy-panel">
              <h1 id="home-thesis" className="home-hero-headline">
                {HEADLINE}
              </h1>
              <p className="home-support home-support--headline">{SUPPORTING_HEADLINE}</p>
              <p className="home-support">{SUPPORTING}</p>
              <div className="cta">
                <Link className="btn primary" href="/products">
                  Explore products →
                </Link>
              </div>
              <p className="cta-follow">
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  Talk to the founder
                </a>
                <Link href="/architecture">How the platform fits</Link>
                <Link href="/labs">Try a simulated lab</Link>
              </p>
            </div>
            <div className="home-hero-bench-panel">
              <PlatformWorkbench />
            </div>
          </div>
        </section>

        <section
          className="section home-portfolio"
          id="products"
          aria-labelledby="portfolio-heading"
        >
          <h2 id="portfolio-heading" className="section-title">
            Engineering jobs, not a suite you must climb.
          </h2>
          <p className="lede home-measure">
            Each product owns a domain with its own public host and maturity. Together they form{' '}
            {PLATFORM_NAME} — optional unity, not mandatory packaging. There is no required adoption
            order.
          </p>
          <div className="product-grid product-grid--portfolio">
            {products.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                variant="portfolio"
                jobTitle={portfolioCopy[product.slug].title}
              />
            ))}
          </div>
          <p className="home-follow">
            <Link href="/products">Compare the products →</Link>
          </p>
        </section>

        <section className="section home-why" aria-labelledby="why-heading">
          <h2 id="why-heading" className="section-title">
            Different engineering problems deserve different owners.
          </h2>
          <p className="lede home-measure">
            Repository lifecycle, infrastructure state, engineering economics, and governed action
            are related problems. They are not the same problem. Mint can name intent those products
            later govern. You can also start on a domain product with no Mint install.
          </p>
          <ul className="why-list">
            {ECOSYSTEM_PRODUCTS.map((item) => (
              <li key={item.slug}>
                <ProductSiteLink href={item.siteUrl}>
                  <strong>{item.name}</strong>
                </ProductSiteLink>
                <span>{whyProductJobs[item.slug]}</span>
              </li>
            ))}
          </ul>
          <p className="home-measure">
            Use one product or use several. They are independent products — not four required steps
            in a bundle.
          </p>
          <p className="home-follow">
            <Link href="/architecture">See how the system is designed →</Link>
          </p>
        </section>

        <section className="section home-start" aria-labelledby="start-heading">
          <h2 id="start-heading" className="section-title">
            Three ways in. Not a sequence.
          </h2>
          <p className="lede home-measure">
            Language-led, product-led, and platform-led are independent choices. They are not stages
            and not a Repave-first path.
          </p>
          <div className="start-paths">
            {ADOPTION_PATHS.map((path) => (
              <article key={path.id} className={`start-featured ${path.className}`}>
                <p className="start-featured-meta">{path.kicker}</p>
                <h3>{path.name}</h3>
                <p>{path.summary}</p>
                <Link href={path.href}>{path.cta} →</Link>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section home-company home-company--philosophy"
          aria-labelledby="company-heading"
        >
          <h2 id="company-heading" className="section-title">
            Unity by choice — not mandatory packaging.
          </h2>
          <p className="lede home-measure">
            {COMPANY_NAME} is a founder-led product company. {PLATFORM_NAME} describes how
            independently adoptable products may connect when you choose. {RELEASE_PHILOSOPHY}
          </p>
          <p className="home-measure">
            Services help teams adopt the products. They are not a consulting catalog. Convergence
            is independent research. It informs how we think. It is not an OpsDevCode product or
            runtime dependency.
          </p>
          <p className="home-company-links">
            <Link href="/about">About OpsDevCode →</Link>
            <Link href="/architecture">Architecture →</Link>
            <Link href="/approach">Our approach →</Link>
            <Link href="/services">Services →</Link>
            <a href={CONVERGENCE_URL} target="_blank" rel="noopener noreferrer">
              Convergence ↗
            </a>
          </p>
        </section>
      </PageFrame>
      <Reveal />
    </>
  )
}
