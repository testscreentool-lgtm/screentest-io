import { Metadata } from 'next'
import RefreshRateTestClient from './RefreshRateTestClient'
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

export const metadata = pageMeta('/refresh-rate-test', "Refresh Rate Test: Verify Your Monitor Hz | 144Hz 240Hz 360Hz", "See the refresh rate your browser is running at and fix a 144Hz, 240Hz or 360Hz monitor stuck at 60Hz. Free and instant.")

const schemaData = buildFaqSchema(faqs)

// ADD THIS - DEFAULT EXPORT:
export default function RefreshRateTestPage() {
  return (
    <>
      <script
        id="refresh-rate-test-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/refresh-rate-test')) }} />
      <RefreshRateTestClient />
    </>
  )
}
