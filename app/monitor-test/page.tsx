import { Metadata } from 'next'
import MonitorTestClient from './MonitorTestClient'
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

// P2 FIX: Removed "2025" from title
export const metadata = pageMeta('/monitor-test', "Monitor Test: 8-in-1 Display Testing Suite", "Check a new or used monitor step by step with this free online monitor test: pixels, backlight, color, sharpness and motion.")

const schemaData = buildFaqSchema(faqs)

export default function MonitorTestPage() {
  return (
    <>
      <script
        id="monitor-test-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/monitor-test')) }} />
      <MonitorTestClient />
    </>
  )
}
