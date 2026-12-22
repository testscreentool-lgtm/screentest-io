import Link from 'next/link'
import { pageMeta } from '../../components/pageMeta'
import { EMAIL_CONFIRMED, Mail } from '../../components/siteContact'
export const metadata = pageMeta('/privacy', "Privacy Policy", "What ScreenTest.io collects, which services it uses and the choices you have: no accounts, no tracking cookies, no analytics scripts.")

export default function Privacy() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl sm:text-[38px] font-extrabold mb-6"><em className="gb">Privacy</em> Policy</h1>
        <p className="text-brand-muted mb-8">Last updated: December 2026</p>
        
        <div className="prose prose-lg max-w-none space-y-8 bg-white rounded-2xl border border-brand-line p-8">
          <section>
            <h2 className="text-2xl font-bold text-brand-ink">Summary</h2>
            <p className="text-brand-muted">
              ScreenTest.io has no accounts, and its pages contain no advertising or analytics scripts. The screen tests run in your browser.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-ink">What the Screen Tests Process</h2>
            <p className="text-brand-muted">
              The tools read values your browser provides, such as screen size, pixel ratio and frame timing, to show results on your device. The site code does not send them to us or store them.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-ink">Cookies and Browser Storage</h2>
            <p className="text-brand-muted">
              The site code does not set cookies or use local or session storage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-ink">Hosting</h2>
            <p className="text-brand-muted">
              The site is hosted by Vercel. As with any web host, requests to the site are processed by its servers, which involves technical data such as your IP address, browser type, the page requested and the time. Vercel handles this under its own privacy policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-ink">Fonts</h2>
            <p className="text-brand-muted">
              Fonts are served from this site, so loading a page does not request fonts from a third party.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-ink">If You Contact Us</h2>
            <p className="text-brand-muted">
              If you email us, we receive your email address and whatever you include in the message, and use it to reply.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-ink">Changes to This Policy</h2>
            <p className="text-brand-muted">
              If we add analytics or any other service that handles visitor data, we will update this page first.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-ink">Contact Us</h2>
            <p className="text-brand-muted">
              {EMAIL_CONFIRMED ? <>Questions about privacy? Email us at{' '}<Mail className="text-brand-blue hover:underline font-semibold" /></> : <>Questions about privacy? Our contact email address is being set up and will be listed on the <Link href="/contact" className="text-brand-blue underline">contact page</Link> when it is working.</>}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
