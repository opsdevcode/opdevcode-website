import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageFrame from '@/components/PageFrame'
import { ProductOverviewCtas, ProductRelatedProducts } from '@/components/ProductOverviewActions'
import ProductSignature from '@/components/ProductSignature'
import MaturityMeta from '@/components/MaturityMeta'
import { pageMeta } from '@/lib/seo'
import { getProduct, productSlugs } from '@/lib/products'

export const dynamic = 'force-static'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return productSlugs.filter((slug) => slug !== 'mint').map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return { title: 'Product' }
  return pageMeta({
    title: product.name,
    description: `${product.domain}. ${product.summary}`,
    path: `/products/${slug}`,
    canonicalUrl: product.publicUrl.startsWith('http') ? `${product.publicUrl}/` : undefined,
  })
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  return (
    <PageFrame>
      <section className={`section product-page product-page--${product.slug}`}>
        <header className="product-page-head">
          <div>
            <MaturityMeta
              index={product.maturityIndex}
              label={product.maturityLabel}
              extra={product.domain}
            />
            <h1 className="page-title">{product.name}</h1>
            <p className="product-job">{product.job}</p>
            <dl className="buyer-strip">
              <div>
                <dt>Problem</dt>
                <dd>{product.compareProblem}</dd>
              </div>
              <div>
                <dt>Input</dt>
                <dd>{product.compareInput}</dd>
              </div>
              <div>
                <dt>Outcome</dt>
                <dd>{product.compareOutcome}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{product.compareAvailability}</dd>
              </div>
            </dl>
          </div>
          <ProductSignature slug={product.slug} />
          <ProductOverviewCtas slug={product.slug} />
        </header>
        <div className="product-page-grid">
          <div>
            <h2>Job</h2>
            <p>{product.summary}</p>
            {product.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div>
            <h2>Verified capability</h2>
            <p>{product.compareOutcome}</p>
            <p className="product-maturity-note">{product.compareAvailability}</p>
          </div>
          <div>
            <h2>Current state</h2>
            <p className="product-maturity-note">{product.maturityNote}</p>
          </div>
          <div>
            <h2>Owns</h2>
            <ul className="bullets">
              {product.owns.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Boundaries</h2>
            <ul className="bullets">
              {product.doesNot.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <ProductRelatedProducts slug={product.slug} />
      </section>
    </PageFrame>
  )
}
