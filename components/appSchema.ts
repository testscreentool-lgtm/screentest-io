import { tools } from './tools'

// SoftwareApplication JSON-LD for a free browser tool. Only facts the page already shows.
export const appSchema = (href: string) => {
  const t = tools.find((x) => x.href === href)!
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: t.name,
    url: `https://screentest.io${href}`,
    description: t.description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any (web browser)',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': 'https://screentest.io/#organization' },
  }
}
