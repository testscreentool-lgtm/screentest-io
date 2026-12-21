import PixelFixerClient from "./PixelFixerClient"
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'

export const metadata = pageMeta('/pixel-fixer', "Pixel Fixer Tool: Try to Fix Stuck Pixels Online | Free Tool", "Flashing colors that may free a stuck pixel. It cannot repair dead pixels. Free, in your browser. Contains flashing light.")



// P2 FIX: JSON-LD moved from client component to server-side rendering
const pixelfixerSchema0 = buildFaqSchema(faqs)

const pixelfixerSchema1 = {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "Pixel Fixer Tool",
            "operatingSystem": "All",
            "applicationCategory": "UtilitiesApplication",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "publisher": { "@id": "https://screentest.io/#organization" }
          }

export default function PixelFixerPage() {
  return (
    <>
      <script
        id="pixel-fixer-schema-0"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pixelfixerSchema0) }}
      />
      <script
        id="pixel-fixer-schema-1"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pixelfixerSchema1) }}
      />
      <PixelFixerClient />
    </>
  )
}
