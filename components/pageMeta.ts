import type { Metadata } from 'next'

// Canonical, Open Graph and Twitter tags from one title and description.
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `https://screentest.io${path}`
  const images = [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ScreenTest - Display Testing Tools' }]
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'en_US', siteName: 'ScreenTest', url, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
  }
}
