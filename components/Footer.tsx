import Link from 'next/link'
import { BrandMark } from '@/components/BrandMark'
import EcosystemFooterLinks from '@/components/EcosystemFooterLinks'
import {
  CALENDLY_URL,
  CONVERGENCE_URL,
  GITHUB_ORG_URL,
  MINT_LANGUAGE_URL,
  SITE_TAGLINE,
} from '@/lib/site'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <BrandMark className="footer-mark" />
          <div>
            <strong>OpsDevCode</strong>
            <p>© {year} · opsdevco.de</p>
            <p>Company. OpsDevCode Platform is the modular offering.</p>
            <p>{SITE_TAGLINE}</p>
          </div>
        </div>
        <EcosystemFooterLinks />
        <div>
          <p className="footer-label">Company</p>
          <Link href="/labs">Labs</Link>
          <Link href="/evaluate">Evaluate</Link>
          <Link href="/approach">Approach</Link>
          <Link href="/architecture">Architecture</Link>
          <Link href="/direction">Direction</Link>
          <Link href="/updates">Updates</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">Company</Link>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Talk
          </a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/security">Security</Link>
        </div>
        <div>
          <p className="footer-label">Resources</p>
          <a href={GITHUB_ORG_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={CONVERGENCE_URL} target="_blank" rel="noopener noreferrer">
            Convergence
          </a>
          <a href={MINT_LANGUAGE_URL} target="_blank" rel="noopener noreferrer">
            Mint language
          </a>
        </div>
      </div>
    </footer>
  )
}
