import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import ProductSiteLink from '@/components/ProductSiteLink'
import {
  ECOSYSTEM_GUIDED_EVALUATION_URL,
  ecosystemProductSiteUrl,
  relatedEcosystemProducts,
} from '@/lib/ecosystem'
import { getProduct, type ProductSlug } from '@/lib/products'

export function ProductOverviewCtas({ slug }: { slug: ProductSlug }) {
  const product = getProduct(slug)
  if (!product) return null

  const siteUrl = ecosystemProductSiteUrl(slug)

  return (
    <p className="cta-row product-overview-ctas">
      <a className="btn primary" href={siteUrl} target="_blank" rel="noopener noreferrer">
        Visit {product.name} website
      </a>
      <ProductSiteLink href={product.ctaHref} className="btn">
        {product.ctaLabel}
      </ProductSiteLink>
      {product.secondaryHref && product.secondaryLabel ? (
        <ProductSiteLink href={product.secondaryHref} className="btn">
          {product.secondaryLabel}
        </ProductSiteLink>
      ) : null}
      <Link className="btn" href={ECOSYSTEM_GUIDED_EVALUATION_URL}>
        Guided evaluation
      </Link>
      <Link className="btn" href="/products">
        All products
      </Link>
    </p>
  )
}

export function ProductRelatedProducts({ slug }: { slug: ProductSlug }) {
  const related = relatedEcosystemProducts(slug)
    .map((item) => getProduct(item.slug))
    .filter((item): item is NonNullable<typeof item> => item !== undefined)

  return (
    <section className="product-related" aria-labelledby={`related-${slug}`}>
      <h2 id={`related-${slug}`}>Related products</h2>
      <p className="lede home-measure">
        Independent products. Optional unity. Each overview stays on this site; product websites
        live on dedicated hosts.
      </p>
      <div className="product-grid">
        {related.map((item) => (
          <ProductCard key={item.slug} product={item} />
        ))}
      </div>
    </section>
  )
}

export default function ProductOverviewActions({ slug }: { slug: ProductSlug }) {
  return (
    <>
      <ProductOverviewCtas slug={slug} />
      <ProductRelatedProducts slug={slug} />
    </>
  )
}
