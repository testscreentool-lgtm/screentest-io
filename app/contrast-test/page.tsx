import ContrastTestClient from "./ContrastTestClient"
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'

export const metadata = pageMeta('/contrast-test', "Contrast Test: Monitor Contrast Ratio & Gamma Testing", "Check black levels, gray steps and gamma with free test patterns. See what good contrast looks like on IPS, VA and OLED.")



// P2 FIX: JSON-LD moved from client component to server-side rendering
const contrasttestSchema0 = buildFaqSchema(faqs)

export default function ContrastTestPage() {
  return (
    <>
      <script
        id="contrast-test-schema-0"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contrasttestSchema0) }}
      />
      <ContrastTestClient />
    </>
  )
}
