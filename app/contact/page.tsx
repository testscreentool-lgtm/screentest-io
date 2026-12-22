import { pageMeta } from '../../components/pageMeta'
import { EMAIL_CONFIRMED, Mail } from '../../components/siteContact'
const CONTACT_DESC = 'Contact ScreenTest.io with feedback, bug reports or questions about the free screen testing tools.'
// the notice is removed automatically once the address is confirmed
export const metadata = pageMeta('/contact', "Contact ScreenTest.io – Support & Feedback", EMAIL_CONFIRMED ? CONTACT_DESC : CONTACT_DESC + ' The contact address is being set up.')

export default function Contact() {
  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl sm:text-[38px] font-extrabold mb-6"><em className="gt">Contact</em> Us</h1>

        <div className="bg-white rounded-2xl border border-brand-line p-8 mb-8">
          <p className="text-lg text-brand-muted mb-8">
            We'd love to hear from you! Whether you have questions, feedback, bug reports,
            or feature suggestions, feel free to reach out.
          </p>

          <div className="bg-brand-tint rounded-lg p-6">
            <h2 className="text-xl font-bold text-brand-ink mb-2">Email</h2>
            {EMAIL_CONFIRMED ? (
              <>
                <p className="text-brand-ink mb-2">For questions, feedback, bug reports, privacy requests and partnerships. For bug reports, include your device, browser and what happened.</p>
                <Mail className="text-brand-blue font-semibold text-lg" />
              </>
            ) : (
              <p className="text-brand-ink">
                Our contact email address is being set up. It will be listed on this page as soon as it is working.
              </p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-brand-line p-8">
          <h2 className="text-2xl font-bold text-brand-ink mb-4">Frequently Asked</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-brand-ink mb-1">Do you offer technical support?</h3>
              <p className="text-brand-muted text-sm">
                Yes, once the contact address above is live. Tell us your device, browser, and the problem you're facing.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-brand-ink mb-1">Can I suggest new features?</h3>
              <p className="text-brand-muted text-sm">
                Absolutely! We're always looking to improve. Once the contact address is listed above, send your ideas there.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
