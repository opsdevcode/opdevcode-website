'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BrandMark } from '@/components/BrandMark'
import ProductsMenu from '@/components/ProductsMenu'
import { CALENDLY_URL } from '@/lib/site'

const navItems = [
  { href: '/integrations', label: 'Integrations', match: '/integrations' },
  { href: '/labs', label: 'Labs', match: '/labs' },
  { href: '/evaluate', label: 'Evaluate', match: '/evaluate' },
  { href: '/approach', label: 'Approach', match: '/approach' },
  { href: '/architecture', label: 'Architecture', match: '/architecture' },
  { href: '/direction', label: 'Direction', match: '/direction' },
  { href: '/about', label: 'Company', match: '/about' },
  { href: CALENDLY_URL, label: 'Talk', external: true },
]

function isActive(pathname: string, match?: string) {
  if (!match) return false
  return pathname === match || pathname.startsWith(`${match}/`)
}

export default function Header() {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <div className="header-wrap">
        <header>
          <Link
            href="/"
            className="brand"
            aria-label="OpsDevCode home"
            onClick={() => setOpen(false)}
          >
            <BrandMark className="brand-mark" />
            <strong className="brand-wordmark">OpsDevCode</strong>
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
          <nav id="site-nav" className={open ? 'is-open' : undefined} aria-label="Primary">
            <ProductsMenu onNavigate={() => setOpen(false)} />
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive(pathname, item.match) ? 'active' : ''}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        </header>
      </div>
    </>
  )
}
