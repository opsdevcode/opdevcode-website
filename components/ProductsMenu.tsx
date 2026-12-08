'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ProductMark } from '@/components/BrandMark'
import ProductSiteLink from '@/components/ProductSiteLink'
import { ECOSYSTEM_PRODUCTS, ECOSYSTEM_PRODUCTS_DIRECTORY_URL } from '@/lib/ecosystem'

function productsActive(pathname: string) {
  return pathname === '/products' || pathname.startsWith('/products/')
}

export default function ProductsMenu({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const active = productsActive(pathname)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      const root = rootRef.current
      if (root && !root.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={rootRef}
      className={`nav-dropdown${open ? ' is-open' : ''}${active ? ' is-active' : ''}`}
    >
      <button
        type="button"
        className="nav-dropdown-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        Products
      </button>
      <div id={panelId} className="nav-dropdown-panel" role="region" aria-label="Products">
        <Link
          href="/products"
          className="nav-dropdown-directory"
          onClick={() => {
            close()
            onNavigate?.()
          }}
        >
          All products
          <span className="nav-dropdown-directory-host">{ECOSYSTEM_PRODUCTS_DIRECTORY_URL}</span>
        </Link>
        <ul className="nav-dropdown-list">
          {ECOSYSTEM_PRODUCTS.map((product) => (
            <li key={product.slug}>
              <ProductSiteLink
                href={product.siteUrl}
                className="nav-dropdown-product"
                onClick={() => {
                  close()
                  onNavigate?.()
                }}
              >
                <ProductMark slug={product.slug} className="nav-dropdown-product-mark" />
                <span>{product.name}</span>
              </ProductSiteLink>
              <Link
                href={product.overviewPath}
                className="nav-dropdown-overview"
                onClick={() => {
                  close()
                  onNavigate?.()
                }}
              >
                Overview
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
