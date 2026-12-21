import { pageMeta } from '../../components/pageMeta'
export const metadata = pageMeta('/privacy', "Privacy Policy", "What ScreenTest.io collects, which services it uses and the choices you have.")

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
        <p className="text-gray-600 mb-8">Last updated: December 2026</p>
        
        <div className="prose prose-lg max-w-none space-y-8 bg-white rounded-2xl shadow-lg p-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900">Summary</h2>
            <p className="text-gray-600">
              ScreenTest.io has no accounts, and its pages contain no advertising or analytics scripts. The screen tests run in your browser.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">What the Screen Tests Process</h2>
            <p className="text-gray-600">
              The tools read values your browser provides, such as screen size, pixel ratio and frame timing, to show results on your device. The site code does not send them to us or store them.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Cookies and Browser Storage</h2>
            <p className="text-gray-600">
              The site code does not set cookies or use local or session storage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Hosting</h2>
            <p className="text-gray-600">
              The site is hosted by Vercel. As with any web host, requests to the site are processed by its servers, which involves technical data such as your IP address, browser type, the page requested and the time. Vercel handles this under its own privacy policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Fonts</h2>
            <p className="text-gray-600">
              Fonts are served from this site, so loading a page does not request fonts from a third party.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">If You Contact Us</h2>
            <p className="text-gray-600">
              If you email us, we receive your email address and whatever you include in the message, and use it to reply.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Changes to This Policy</h2>
            <p className="text-gray-600">
              If we add analytics or any other service that handles visitor data, we will update this page first.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
            <p className="text-gray-600">
              Questions about privacy? Email us at{' '}
              <a href="mailto:privacy@screentest.io" className="text-blue-600 hover:underline font-semibold">
                privacy@screentest.io
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
