import { pageMeta } from '../../components/pageMeta'
export const metadata = pageMeta('/contact', "Contact ScreenTest.io – Support & Feedback", "Contact ScreenTest.io with feedback, bug reports or questions about the free screen testing tools.")

export default function Contact() {
  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl sm:text-[38px] font-extrabold mb-6"><span className="text-brand-teal">Contact</span> Us</h1>
        
        <div className="bg-white rounded-2xl border border-brand-line p-8 mb-8">
          <p className="text-lg text-brand-muted mb-8">
            We'd love to hear from you! Whether you have questions, feedback, bug reports, 
            or feature suggestions, feel free to reach out.
          </p>

          <div className="space-y-6">
            <div className="bg-brand-tint rounded-lg p-6">
              <h2 className="text-xl font-bold text-brand-ink mb-2">Email</h2>
              <a 
                href="mailto:contact@screentest.io" 
                className="text-brand-blue hover:text-brand-blue font-semibold text-lg"
              >
                contact@screentest.io
              </a>
            </div>

            <div className="bg-brand-tint rounded-lg p-6">
              <h2 className="text-xl font-bold text-brand-ink mb-2">Feedback</h2>
              <p className="text-brand-ink">
                Found a bug? Have a feature request? Send us your thoughts at{' '}
                <a href="mailto:feedback@screentest.io" className="font-semibold hover:underline">
                  feedback@screentest.io
                </a>
              </p>
            </div>

            <div className="bg-brand-tint rounded-lg p-6">
              <h2 className="text-xl font-bold text-brand-ink mb-2">Partnerships</h2>
              <p className="text-brand-ink">
                Interested in partnering or collaboration? Reach out to{' '}
                <a href="mailto:partnerships@screentest.io" className="font-semibold hover:underline">
                  partnerships@screentest.io
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-brand-line p-8">
          <h2 className="text-2xl font-bold text-brand-ink mb-4">Frequently Asked</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-brand-ink mb-1">Do you offer technical support?</h3>
              <p className="text-brand-muted text-sm">
                Yes! If you're experiencing issues with our tools, email us with details about 
                your device, browser, and the problem you're facing.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-brand-ink mb-1">Can I suggest new features?</h3>
              <p className="text-brand-muted text-sm">
                Absolutely! We're always looking to improve. Send your ideas to feedback@screentest.io
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
