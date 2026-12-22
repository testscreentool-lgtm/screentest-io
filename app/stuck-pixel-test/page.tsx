import StuckPixelClient from './StuckPixelClient'
import { faqSchema } from '../../components/Article'
import { faqs } from './content'
import { pageMeta } from '../../components/pageMeta'
import { appSchema } from '../../components/appSchema'

export const metadata = pageMeta('/stuck-pixel-test', "Stuck Pixel Test: Check for Stuck Pixels Online", "Stuck pixel test: use solid color screens to find a stuck pixel, tell it from a dead one, then try the pixel fixer. Free, in your browser.")

export default function StuckPixelTestPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema('/stuck-pixel-test')) }} />
      <StuckPixelClient />
    </>
  )
}
