import Link from 'next/link'
import { ProductMark } from '@/components/BrandMark'
import ProductSiteLink from '@/components/ProductSiteLink'
import {
  ECOSYSTEM_COMPANY_URL,
  ECOSYSTEM_GUIDED_EVALUATION_URL,
  ECOSYSTEM_PRODUCTS,
  ECOSYSTEM_PRODUCTS_DIRECTORY_URL,
} from '@/lib/ecosystem'

export default function EcosystemFooterLinks() {
  return (
    <div className="footer-ecosystem">
      <p className="footer-label">Ecosystem</p>
      <a href={ECOSYSTEM_COMPANY_URL}>Company</a>
      <a href={ECOSYSTEM_PRODUCTS_DIRECTORY_URL}>Product directory</a>
      <Link href="/evaluate">Guided evaluation</Link>
      <span className="footer-ecosystem-muted">{ECOSYSTEM_GUIDED_EVALUATION_URL}</span>
      <p className="footer-label footer-label--nested">Product websites</p>
      {ECOSYSTEM_PRODUCTS.map((product) => (
        <ProductSiteLink key={product.slug} href={product.siteUrl} className="footer-product">
          <ProductMark slug={product.slug} className="footer-product-mark" />
          {product.name}
        </ProductSiteLink>
      ))}
    </div>
  )
}
