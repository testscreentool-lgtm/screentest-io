import { Metadata } from 'next'
import ScreenResolutionClient from './ScreenResolutionClient'
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

// P3 FIX: Added openGraph and twitter metadata
export const metadata = pageMeta('/screen-resolution', "Screen Resolution Test: Check Resolution & Pixel Density | Free Tool", "Instantly see your screen resolution and pixel ratio, and work out pixel density from your screen size. Free, no download.")



// P2 FIX: JSON-LD moved from client component to server-side rendering
const faqSchema = buildFaqSchema(faqs)

export default function Page() {
  return (
    <>
      <script
        id="screen-resolution-schema-0"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/screen-resolution')) }} />
      <ScreenResolutionClient />
    </>
  )
}
