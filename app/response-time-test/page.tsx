import ResponseTimeTestClient from './ResponseTimeTestClient'
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

// P2 FIX: Removed "2025" from title
export const metadata = pageMeta('/response-time-test', "Response Time Test: Monitor Ghosting & Motion Blur Test", "Run a monitor response time test with moving UFO patterns to spot ghosting and motion blur and compare overdrive settings. A visual test, not a lab measurement.")



// P2 FIX: JSON-LD moved from client component to server-side rendering
const responsetimetestSchema0 = buildFaqSchema(faqs)

export default function ResponseTimeTestPage() {
  return (
    <>
      <script
        id="response-time-test-schema-0"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(responsetimetestSchema0) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/response-time-test')) }} />
      <ResponseTimeTestClient />
    </>
  )
}
