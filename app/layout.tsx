// File: /app/layout.tsx
// Root layout with navigation menu, SEO, Fonts, and Correct Schema

import type { Metadata } from 'next'
import { contactPoint } from '../components/siteContact'
import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'
import './design.css'
import ToolsMenu from '@/components/ToolsMenu'
import Footer from '@/components/Footer'

// one self-hosted variable font for the whole site
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

// Orbitron SemiBold (SIL OFL 1.1, see /licenses): small display labels and numerals only
const display = localFont({ src: './fonts/Orbitron-SemiBold.ttf', weight: '600', variable: '--font-display', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://screentest.io'),

  // Google Search Console verification
  verification: {
    google: 'NVLBiVsRjspMpvEPLdNlULVN_Ff-cn9vjvp8BlQLV0g',
  },

  title: {
    default: 'ScreenTest - Free Professional Display Testing Tools',
    template: '%s | ScreenTest',
  },

  description:
    "Free online screen tests for monitors, phones and TVs: dead pixel, black, white, color, refresh rate and more. No download.",

  keywords: [
    'screen test',
    'dead pixel test',
    'monitor test',
    'display test',
    'pixel checker',
    'black screen test',
    'white screen test',
    'screen calibration',
    'monitor calibration',
    'display testing tools',
  ],

  authors: [{ name: 'ScreenTest' }],
  creator: 'ScreenTest',
  publisher: 'ScreenTest',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  alternates: {
    canonical: 'https://screentest.io/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://screentest.io/',
    siteName: 'ScreenTest',
    title: 'ScreenTest - Free Display Testing Tools',
    description:
      "Free online screen tests for monitors, phones and TVs: dead pixel, black, white, color, refresh rate and more. No download.",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ScreenTest: free screen tests for your display',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'ScreenTest - Display Testing Tools',
    description:
      'Free online display testing tools. Check for dead pixels, tint and other display faults.',
    images: ['/og-image.png'],
  },
}

// ------------------
// Correct Schema.org Graph
// P0 FIX: Removed fake sameAs social links, removed non-functional SearchAction
// ------------------

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://screentest.io/#organization",
      name: "ScreenTest",
      url: "https://screentest.io/",
      logo: "https://screentest.io/favicon.svg",
      description:
        "Free browser-based display testing tools for monitors, TVs, and mobile devices.",
      // sameAs removed: no verified social profiles exist yet
      ...(contactPoint ? { contactPoint } : {}),
    },
    {
      "@type": "WebSite",
      "@id": "https://screentest.io/#website",
      url: "https://screentest.io/",
      name: "ScreenTest",
      publisher: {
        "@id": "https://screentest.io/#organization",
      },
      // SearchAction removed: site has no search functionality at /?s=
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaGraph),
          }}
        />
      </head>

      <body className="st min-h-screen bg-brand-bg text-brand-ink">
        <a className="skip" href="#main">Skip to the content</a>
        <ToolsMenu />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
