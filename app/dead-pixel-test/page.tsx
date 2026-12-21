import DeadPixelTestClient from "./DeadPixelTestClient"
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'

export const metadata = pageMeta('/dead-pixel-test', "Dead Pixel Test – Free Online Screen Checker", "Cycle solid colors in full screen to find dead or stuck pixels on any monitor, laptop, phone or TV. Free, no download.")



// P2 FIX: JSON-LD moved from client component to server-side rendering
const deadpixeltestSchema0 = buildFaqSchema(faqs)

const deadpixeltestSchema1 = {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "Dead Pixel Test Tool",
            "operatingSystem": "All",
            "applicationCategory": "UtilitiesApplication",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "publisher": { "@id": "https://screentest.io/#organization" }
          }

const breadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://screentest.io/' },
    { '@type': 'ListItem', position: 2, name: 'Dead Pixel Test', item: 'https://screentest.io/dead-pixel-test' },
  ],
}

export default function DeadPixelTestPage() {
  return (
    <>
      <script
        id="dead-pixel-test-schema-0"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(deadpixeltestSchema0) }}
      />
      <script
        id="dead-pixel-test-schema-1"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(deadpixeltestSchema1) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <DeadPixelTestClient />
    </>
  )
}
