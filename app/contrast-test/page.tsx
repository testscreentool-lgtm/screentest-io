import ContrastTestClient from "./ContrastTestClient"
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

export const metadata = pageMeta('/contrast-test', "Contrast Test: Monitor Contrast Ratio & Gamma", "Run a contrast test with free patterns: check black levels, gray steps and gamma, and see what good contrast looks like on IPS, VA and OLED.")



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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/contrast-test')) }} />
      <ContrastTestClient />
    </>
  )
}
