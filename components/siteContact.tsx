// One source of truth for the site's single contact address.
// The address stays out of every page and the structured data until the owner confirms
// that mail is delivered: set EMAIL_CONFIRMED to true only after a test message arrives.
export const EMAIL_CONFIRMED = false

export const CONTACT_EMAIL = 'contact@screentest.io'

// The address as a mailto link when confirmed; nothing otherwise (callers show their own notice).
export function Mail({ className }: { className?: string }) {
  if (!EMAIL_CONFIRMED) return null
  return <a href={`mailto:${CONTACT_EMAIL}`} className={className}>{CONTACT_EMAIL}</a>
}

// Organization.contactPoint for JSON-LD, only once the address is confirmed.
export const contactPoint = EMAIL_CONFIRMED
  ? { '@type': 'ContactPoint', contactType: 'customer support', email: CONTACT_EMAIL, url: 'https://screentest.io/contact' }
  : undefined
