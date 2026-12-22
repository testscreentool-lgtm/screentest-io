import Link from 'next/link'
import Article, { slug, type Faq, type Section } from './Article'
import Reveal from './Reveal'
import TocBar from './TocBar'
import GlowScope from './GlowScope'
import { tools, families, familyMeta, Glyph, ToolSpecimen } from './tools'

export const primary = 'btn solid'
export const exitButton = 'btn'

function ToolList({ current }: { current: string }) {
  return (
    <>
      {families.map((f) => (
        <div key={f}>
          <p className={`sf ${familyMeta[f].tone}`}>{f === 'Pixels' ? 'Pixel' : f} tests</p>
          <ul>
            {tools.filter((t) => t.family === f).map((t) => (
              <li key={t.href}><Link href={t.href} aria-current={t.href === current ? 'page' : undefined}>{t.short.replace(' Test', '')}</Link></li>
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
  illustration?: React.ReactNode
}

export default function ToolPage({ href, title, accent, lead, children, limits, sections, faqs, cta, relatedHeading, related, illustration }: Props) {
  const tool = tools.find((t) => t.href === href)!
  const fam = familyMeta[tool.family]
  const [before, after] = title.split(accent)
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://screentest.io' },
      { '@type': 'ListItem', position: 2, name: tool.name, item: `https://screentest.io${href}` },
    ],
  }
  // "What This Test Cannot Measure" pairs with the limits list instead of standing alone
  const pairIdx = sections.findIndex((s) => /cannot (measure|tell)/i.test(s.h))
  const pair = pairIdx >= 0 ? sections[pairIdx] : null
  const rest = sections.filter((_, i) => i !== pairIdx)
  const toc = [...rest.map((s, i) => ({ id: slug(s.h), label: `${String(i + 1).padStart(2, '0')} ${s.h.replace(/\?$/, '')}` })), { id: 'faq', label: 'FAQ' }]
  const limitsNode = (
    <Reveal className="limits" id="limits">
      <section className="lim"><p className="kick">Be realistic</p><h2>What It <em className="gt">Cannot</em> Tell You</h2><ul className="ul">{limits.map((l) => <li key={l}>{l}</li>)}</ul></section>
      {pair && <section className="lim alt"><p className="kick">Measurement</p><h2>{pair.h}</h2>{pair.p?.map((t) => <p key={t}>{t}</p>)}</section>}
    </Reveal>
  )
  return (
    <div className="st wrap tgrid">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <nav aria-label="Tools" className="side"><ToolList current={href} /></nav>
      <article className="art">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">{tool.name}</span></nav>
        <details key={href} className="switch">
          <summary>Switch tool: {tool.short}</summary>
          <nav aria-label="Switch tool"><ToolList current={href} /></nav>
        </details>

        <header className="thero">
          <div className="glass tpanel">
            <div className="tcopy">
              <p className="eyebrow"><i className="pulse" aria-hidden="true" />{tool.family === 'Pixels' ? 'Pixel' : tool.family} tests</p>
              <h1>{before}<em className={fam.grad}>{accent}</em>{after}</h1>
              <p className="lead">{lead}</p>
              {children}
            </div>
            <div className="tillo">{illustration ?? <ToolSpecimen href={href} label={tool.name} />}</div>
          </div>
        </header>

        <TocBar items={toc} />
        <Article sections={rest} faqs={faqs} inject={{ after: Math.min(3, rest.length), node: limitsNode }} />

        {cta && (
          <Reveal as="section" className="cta">
            <div><h2>{cta.heading}</h2><p>{cta.text}</p></div>
            <button type="button" onClick={cta.onClick} className="btn solid">{cta.label}<span className="sheen" aria-hidden="true" /></button>
          </Reveal>
        )}

        <Reveal as="section">
          <h2 className="rh">{relatedHeading}</h2>
          <GlowScope as="ul" className="rel">
            {related.map(([to, text]) => {
              const t = tools.find((x) => x.href === to)!
              return (
                <li key={to}>
                  <Link href={to} className={`glow ${familyMeta[t.family].tone}`}>
                    <span className="glow-fx" aria-hidden="true" />
                    <Glyph href={to} />
                    <span className="tx"><strong>{t.name}</strong><small>{text}</small></span>
                  </Link>
                </li>
              )
            })}
          </GlowScope>
        </Reveal>
      </article>
    </div>
  )
}
