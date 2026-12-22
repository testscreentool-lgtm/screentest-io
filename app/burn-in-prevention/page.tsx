import { Metadata } from 'next'
import BurnInPreventionClient from './BurnInPreventionClient'
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

// P3 FIX: Added twitter metadata (was missing)
export const metadata = pageMeta('/burn-in-prevention', "Burn-in Prevention for OLED Screens | Free Screensaver Tool", "Moving screensaver pattern and practical settings for OLED screens. It cannot guarantee protection or reverse existing burn-in.")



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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/burn-in-prevention')) }} />
      <BurnInPreventionClient />
    </>
  )
}
