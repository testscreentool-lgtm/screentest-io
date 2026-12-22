import { Metadata } from 'next'
import ColorTestClient from './ColorTestClient'
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

// P3 FIX: Added openGraph and twitter metadata
export const metadata = pageMeta('/color-test', "RGB Test: Monitor Color Test Online", "Full-screen RGB, CMY and gray patterns to check your monitor colors by eye. Free color test for screens, no download.")



// P2 FIX: JSON-LD moved from client component to server-side rendering
const faqSchema = buildFaqSchema(faqs)

export default function ColorTestPage() {
  return (
    <>
      <script
        id="color-test-schema-0"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/color-test')) }} />
      <ColorTestClient />
    </>
  )
}
