import { Metadata } from 'next'
import BlackScreenClient from './BlackScreenClient'
import { faqSchema as buildFaqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'

export const metadata = pageMeta('/black-screen', "Black Screen Test: Full Screen Online", "Show a pure black full screen to check backlight bleed, OLED uniformity and bright stuck pixels. Free, instant, no download.")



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

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://screentest.io"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Black Screen Test",
        "item": "https://screentest.io/black-screen"
      }
    ]
  }

const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Run a Black Screen Test",
    "description": "Step-by-step guide to test your display for dead pixels and backlight bleeding using a black screen test.",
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
        "text": "Turn off all room lights to create complete darkness for accurate defect detection.",
        "position": 2
      },
      {
        "@type": "HowToStep",
        "name": "Scan the screen",
        "text": "Systematically scan your screen from corner to corner, looking for bright spots (stuck or hot pixels) or edge glow (backlight bleeding).",
        "position": 3
      },
      {
        "@type": "HowToStep",
        "name": "Check center area",
        "text": "Focus on the center third of the screen where defects have the highest impact on daily use.",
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
      <script
        id="black-screen-schema-1"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        id="black-screen-schema-2"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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
