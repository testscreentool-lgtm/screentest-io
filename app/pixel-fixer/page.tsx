import PixelFixerClient from "./PixelFixerClient"
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'

export const metadata = pageMeta('/pixel-fixer', "Pixel Fixer: Stuck Pixel Fix Tool Online", "Try a stuck pixel fix online: step a colour patch over the pixel with no rapid flashing. It cannot repair dead pixels and is not guaranteed.")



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
