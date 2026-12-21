import Link from 'next/link'
import Article, { type Faq, type Section } from './Article'
import { tools, families, familyInk, ToolIcon } from './tools'

export const primary = 'min-h-[48px] rounded-[10px] bg-brand-blue px-7 font-semibold text-white hover:brightness-110'
export const exitButton = 'min-h-[44px] rounded-[10px] border-2 border-white bg-[#121826] px-5 font-semibold text-white'

function ToolList({ current }: { current: string }) {
  return (
    <>
      {families.map((f) => (
        <div key={f} className="mb-4 last:mb-0">
          <p className={`mb-1 text-sm font-bold ${familyInk[f]}`}>{f === 'Pixels' ? 'Pixel' : f} tests</p>
          <ul>
            {tools.filter((t) => t.family === f).map((t) => (
              <li key={t.href}>
                <Link href={t.href} aria-current={t.href === current ? 'page' : undefined} className={`flex min-h-[36px] items-center gap-2 rounded-lg px-2 text-sm hover:bg-white ${t.href === current ? 'bg-brand-tint font-semibold text-brand-blue' : ''}`}>
                  <ToolIcon href={t.href} className="h-[18px] w-[18px]" />
                  {t.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  )
}

type Props = {
  href: string
  title: string
  accent: string
  lead: string
  children: React.ReactNode
  limits: string[]
  sections: Section[]
  faqs: Faq[]
  cta?: { heading: string; text: string; label: string; onClick: () => void }
  relatedHeading: string
  related: [href: string, text: string][]
}

export default function ToolPage({ href, title, accent, lead, children, limits, sections, faqs, cta, relatedHeading, related }: Props) {
  const tool = tools.find((t) => t.href === href)!
  const [before, after] = title.split(accent)
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://screentest.io' },
      { '@type': 'ListItem', position: 2, name: tool.name, item: `https://screentest.io${href}` },
    ],
  }
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-10 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <nav aria-label="Tools" className="hidden self-start lg:block">
        <ToolList current={href} />
      </nav>
      <article className="min-w-0">
        <nav aria-label="Breadcrumb" className="mb-3 text-sm text-brand-muted">
          <Link href="/" className="underline">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">{tool.name}</span>
        </nav>
        <details key={href} className="mb-4 rounded-[10px] border border-brand-line bg-white lg:hidden">
          <summary className="flex min-h-[44px] cursor-pointer items-center px-3 font-semibold">Switch tool: {tool.short}</summary>
          <nav aria-label="Switch tool" className="border-t border-brand-line p-3">
            <ToolList current={href} />
          </nav>
        </details>

        <header className="mb-6 rounded-2xl border border-brand-line bg-white p-5 md:p-8">
          <h1 className="mb-3 text-3xl font-extrabold sm:text-[38px]">
            {before}<span className={familyInk[tool.family]}>{accent}</span>{after}
          </h1>
          <p className="mb-5 max-w-[60ch] text-brand-muted">{lead}</p>
          {children}
        </header>

        <section className="mb-6 rounded-2xl border border-brand-line bg-brand-tint p-6 md:p-8">
          <h2 className="mb-3 text-2xl font-bold">What It Cannot Tell You</h2>
          <ul className="list-disc space-y-2 pl-5">
            {limits.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </section>

        <Article sections={sections} faqs={faqs} />

        {cta && (
          <section className="mb-10 rounded-2xl border border-brand-line bg-white p-6 md:p-8">
            <h2 className="mb-3 text-2xl font-bold">{cta.heading}</h2>
            <p className="mb-5 text-brand-muted">{cta.text}</p>
            <button type="button" onClick={cta.onClick} className={primary}>{cta.label}</button>
          </section>
        )}

        <section>
          <h2 className="mb-4 text-2xl font-bold">{relatedHeading}</h2>
          <ul className="border-t border-brand-line">
            {related.map(([to, text]) => (
              <li key={to} className="border-b border-brand-line">
                <Link href={to} className="flex items-start gap-3 py-4 hover:bg-white">
                  <ToolIcon href={to} className="mt-1 text-brand-blue" />
                  <span>
                    <span className="block font-semibold text-brand-blue">{tools.find((t) => t.href === to)!.name}</span>
                    <span className="block text-brand-muted">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  )
}
