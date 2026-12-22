import BrightnessTestClient from "./BrightnessTestClient"
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

// P2 FIX: Removed "2025" from title
export const metadata = pageMeta('/brightness-test', "Brightness Test: Monitor Nits & HDR Guide", "Check brightness levels and uniformity on screen and learn what nit ratings mean for HDR and daily use. Free brightness test.")



// P2 FIX: JSON-LD moved from client component to server-side rendering
const faqSchema = buildFaqSchema(faqs)

export default function BrightnessTestPage() {
  return (
    <>
      <script
        id="brightness-test-schema-0"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/brightness-test')) }} />
      <BrightnessTestClient />
    </>
  )
}
