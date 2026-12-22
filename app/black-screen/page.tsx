import { Metadata } from 'next'
import BlackScreenClient from './BlackScreenClient'
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

export const metadata = pageMeta('/black-screen', "Black Screen Test: Full Screen Online", "Run a black screen test in full screen to check backlight bleed, OLED uniformity and bright stuck pixels. Free, instant, no download.")



// P2 FIX: JSON-LD moved from client component to server-side rendering
const faqSchema = buildFaqSchema(faqs)

const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Black Screen Test",
    "description": "Free full-screen black test for stuck pixels and backlight bleeding.",
    "url": "https://screentest.io/black-screen",
    "publisher": { "@id": "https://screentest.io/#organization" },
    "inLanguage": "en-US"
  }

const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Run a Black Screen Test",
    "description": "Step-by-step guide to check your display for stuck (always-lit) pixels and backlight bleed using a black screen test.",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Start the test",
        "text": "Click the 'Start Black Screen Test' button to begin fullscreen testing.",
        "position": 1
      },
      {
        "@type": "HowToStep",
        "name": "Eliminate lighting",
        "text": "Turn off all room lights to create complete darkness so defects are easier to see.",
        "position": 2
      },
      {
        "@type": "HowToStep",
        "name": "Scan the screen",
        "text": "Scan the corners and edges, then work through the centre in rows, looking for bright spots (stuck or hot pixels) or edge glow (backlight bleeding).",
        "position": 3
      },
      {
        "@type": "HowToStep",
        "name": "Work through the centre",
        "text": "Move through the middle of the screen in rows so no area is skipped.",
        "position": 4
      },
      {
        "@type": "HowToStep",
        "name": "Allow eye adaptation",
        "text": "Let your eyes adjust to the darkness for a short while before judging faint glow.",
        "position": 5
      }
    ]
  }

export default function Page() {
  return (
    <>
      <script
        id="black-screen-schema-0"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/black-screen')) }} />
      <script
        id="black-screen-schema-1"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        id="black-screen-schema-3"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <BlackScreenClient />
    </>
  )
}
