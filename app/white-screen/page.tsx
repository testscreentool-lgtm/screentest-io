import WhiteScreenClient from "./WhiteScreenClient"
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

export const metadata = pageMeta('/white-screen', "White Screen Test: Detect Dark Dead Pixels | Free Tool", "Show a pure white full screen to spot dark pixels, dirt and uneven backlight on monitors, phones and TVs. Free and instant.")



// P2 FIX: JSON-LD moved from client component to server-side rendering
const faqSchema = buildFaqSchema(faqs)

export default function WhiteScreenPage() {
  return (
    <>
      <script
        id="white-screen-schema-0"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/white-screen')) }} />
      <WhiteScreenClient />
    </>
  )
}
