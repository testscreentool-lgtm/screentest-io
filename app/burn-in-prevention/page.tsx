import { Metadata } from 'next'
import BurnInPreventionClient from './BurnInPreventionClient'
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'

// P3 FIX: Added twitter metadata (was missing)
export const metadata = pageMeta('/burn-in-prevention', "Burn-in Prevention: Protect OLED Displays | Free Screensaver Tool", "Moving patterns and practical settings that reduce OLED burn-in risk. It cannot reverse existing burn-in.")



// P2 FIX: JSON-LD moved from client component to server-side rendering
const faqSchema = buildFaqSchema(faqs)

export default function Page() {
  return (
    <>
      <script
        id="burn-in-prevention-schema-0"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BurnInPreventionClient />
    </>
  )
}
