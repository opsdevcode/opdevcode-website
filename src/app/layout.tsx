import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import Script from 'next/script'
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from 'next/font/google'
import './globals.css'
import GtmClicks from '@/components/GtmClicks'
import UmamiTracker from '@/components/UmamiTracker'
import { UMAMI_SANITIZE_INLINE } from '@/lib/analytics.contract.mjs'
import {
  COMPANY_APPLE_ICON_SRC,
  COMPANY_BANNER_SRC,
  COMPANY_LOGO_SRC,
  SITE_DESCRIPTION,
  SITE_SHARE_TITLE,
  SITE_TAGLINE,
  SITE_URL,
} from '@/lib/site'

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
})
const plexSerif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-serif',
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-mono',
})

export const viewport: Viewport = {
  themeColor: '#F3EFE6',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `OpsDevCode | ${SITE_TAGLINE.replace(/\.$/, '')}`,
    template: '%s | OpsDevCode',
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_SHARE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: 'website',
    images: [
      {
        url: COMPANY_BANNER_SRC,
        width: 1200,
        height: 630,
        alt: SITE_SHARE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_SHARE_TITLE,
    description: SITE_DESCRIPTION,
    images: [COMPANY_BANNER_SRC],
  },
  icons: { icon: COMPANY_LOGO_SRC, apple: COMPANY_APPLE_ICON_SRC },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexSerif.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Script id="opsdevcode-umami-sanitize" strategy="beforeInteractive">
          {UMAMI_SANITIZE_INLINE}
        </Script>
        <UmamiTracker />
        <GtmClicks />
        {children}
      </body>
    </html>
  )
}
