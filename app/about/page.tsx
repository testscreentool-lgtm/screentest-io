import Link from 'next/link'
import { pageMeta } from '../../components/pageMeta'
import { EMAIL_CONFIRMED, Mail } from '../../components/siteContact'
export const metadata = pageMeta('/about', "About ScreenTest.io – Free Monitor & Display Testing Tools", "How the ScreenTest.io display tests work, what they can and cannot tell you, and how to report a mistake or contact us.")
export default function About() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl sm:text-[38px] font-extrabold mb-6">About <em className="gb">ScreenTest.io</em></h1>
        
        <div className="prose prose-lg max-w-none space-y-6">
          <p className="text-xl text-brand-muted leading-relaxed">
            ScreenTest.io provides free display testing tools that run in your browser. 
            Whether you're a designer, gamer, tech professional, or just want to ensure your monitor 
            is working perfectly, the tools help you check your display by eye.
          </p>

          <div className="bg-white rounded-2xl border border-brand-line p-6 md:p-8 my-8">
            <h2 className="text-3xl font-bold text-brand-ink mb-4">Our Mission</h2>
            <p className="text-brand-muted leading-relaxed">
              Make display testing accessible to everyone, completely free, with no downloads 
              or signups required. We believe everyone deserves tools to verify their display quality and 
              detect issues early.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-brand-line p-6 md:p-8 my-8">
            <h2 className="text-3xl font-bold text-brand-ink mb-4">What We Offer</h2>
            <ul className="space-y-3 text-brand-muted">
              <li className="flex items-start">
                <span aria-hidden="true" className="text-brand-teal mr-2">✓</span>
                <span><strong>Display tools:</strong> From dead pixel checks to burn-in prevention</span>
              </li>
              <li className="flex items-start">
                <span aria-hidden="true" className="text-brand-teal mr-2">✓</span>
                <span><strong>100% Free:</strong> No hidden costs, no premium tiers, no subscriptions</span>
              </li>
              <li className="flex items-start">
                <span aria-hidden="true" className="text-brand-teal mr-2">✓</span>
                <span><strong>No Download Required:</strong> Works instantly in your browser</span>
              </li>
              <li className="flex items-start">
                <span aria-hidden="true" className="text-brand-teal mr-2">✓</span>
                <span><strong>Privacy:</strong> No accounts, and no advertising or analytics scripts on the pages</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-brand-line p-6 md:p-8 my-8">
            <h2 className="text-3xl font-bold text-brand-ink mb-4">How the Tests Work and Their Limits</h2>
            <p className="text-brand-muted leading-relaxed mb-4">
              Most tools show colors, patterns or motion full screen, and you judge the result with your own eyes.
              The refresh rate and resolution tools report estimates based on values your browser provides.
            </p>
            <p className="text-brand-muted leading-relaxed">
              A web page cannot measure brightness in nits, color accuracy, contrast ratio or pixel response time.
              Those need dedicated measuring equipment.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-brand-line p-6 md:p-8 my-8">
            <h2 className="text-3xl font-bold text-brand-ink mb-4">How to Judge a Result</h2>
            <p className="text-brand-muted leading-relaxed mb-4">
              Clean the screen, set the browser zoom to 100 percent and look from your normal viewing position.
              Each tool page has a section headed “What It Cannot Tell You”. Read it before you return a product or make a warranty claim.
            </p>
            <p className="text-brand-muted leading-relaxed">
              If something on a page is wrong or unclear, please tell us through the <Link href="/contact" className="text-brand-blue underline">contact page</Link>.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-brand-line p-6 md:p-8 my-8">
            <h2 className="text-3xl font-bold text-brand-ink mb-4">Sources and Corrections</h2>
            <p className="text-brand-muted leading-relaxed mb-4">
              The pages are practical how-to checks, not laboratory reviews, and they do not publish measurements or product ratings.
              Where a page names a standard or certification, it links to the organisation that publishes it. Page text was last updated in December 2026.
            </p>
            <p className="text-brand-muted leading-relaxed">
              If a statement is wrong or out of date, <Link href="/contact" className="text-brand-blue underline">tell us</Link>{EMAIL_CONFIRMED && <> at <Mail className="text-brand-blue underline" /></>} and we will correct it.
            </p>
          </div>

          <div className="bg-brand-tint rounded-xl p-8 my-8">
            <h2 className="text-2xl font-bold text-brand-ink mb-4">Get in Touch</h2>
            <p className="text-brand-ink mb-4">
              Have feedback, questions, or suggestions? We'd love to hear from you!
            </p>
            <Link 
              href="/contact"
              className="inline-block bg-brand-blue text-white px-6 py-3 rounded-lg font-semibold hover:brightness-110 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
