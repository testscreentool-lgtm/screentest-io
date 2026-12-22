import Link from 'next/link'
import Reveal from './Reveal'
import { tools } from './tools'

export type Faq = [question: string, answer: string]
export type Section = {
  h: string
  p?: string[]
  list?: string[]
  table?: { head: string[]; rows: string[][] }
  after?: string[]
  sources?: [label: string, href: string][]
}

export const faqSchema = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([name, text]) => ({
    '@type': 'Question',
    name,
    acceptedAnswer: { '@type': 'Answer', text },
  })),
})

export const slug = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48)

// "Use" cells that name a tool become links ("White screen" -> /white-screen)
const toolHref = (label: string) => {
  const k = label.toLowerCase().replace('colour', 'color')
  return tools.find((t) => t.name.toLowerCase().replace(' test', '') === k || t.name.toLowerCase() === k || t.short.toLowerCase() === k)?.href
}

function Table({ s }: { s: Section }) {
  const t = s.table!
  return (
    <div className="tw" tabIndex={0} role="region" aria-label={s.h}>
      <table className="diag" role="table">
        <thead role="rowgroup"><tr role="row">{t.head.map((h) => <th key={h} scope="col" role="columnheader">{h}</th>)}</tr></thead>
        <tbody role="rowgroup">
          {t.rows.map((r) => <tr key={r[0]} role="row">{r.map((c, i) => <td key={i} role="cell" data-label={t.head[i]}>{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  )
}

// a two-column "look for / use" table reads better as choices that link to the right test
function Choices({ s }: { s: Section }) {
  const t = s.table!
  return (
    <ul className="vs">
      {t.rows.map(([look, use]) => {
        const href = toolHref(use)
        return (
          <li key={look}>
            <span className="lf"><b>{t.head[0]}</b>{look}</span>
            {href ? <Link className="use" href={href}><b>{t.head[1]}</b>{use}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link> : <span className="use"><b>{t.head[1]}</b>{use}</span>}
          </li>
        )
      })}
    </ul>
  )
}

const kicker = (s: Section, i: number) => (i === 0 ? 'Overview' : s.table ? 'Reference' : s.list ? 'Method' : 'Guide')

export default function Article({ sections, faqs, inject }: { sections: Section[]; faqs: Faq[]; inject?: { after: number; node: React.ReactNode } }) {
  return (
    <>
      {sections.map((s, i) => (
        <div key={s.h}>
          <Reveal as="section" className="ed" id={slug(s.h)}>
            <div className="edh"><span className="num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><p className="kick">{kicker(s, i)}</p><h2>{s.h}</h2></div>
            <div className="edb">
              {s.p?.map((t, k) => <p key={t} className={i === 0 && k === 0 ? 'lede' : undefined}>{t}</p>)}
              {s.list && <ol className={`steps2 ${s.list.length > 4 ? 'rail' : 'grid4'}`}>{s.list.map((t) => <li key={t}>{t}</li>)}</ol>}
              {s.table && (s.table.head.length === 2 && /^use$/i.test(s.table.head[1]) ? <Choices s={s} /> : <Table s={s} />)}
              {s.after?.map((t) => <p key={t}>{t}</p>)}
              {s.sources && <p className="srcs">Sources: {s.sources.map(([l, u], k) => <span key={u}>{k > 0 && ', '}<a href={u} rel="noopener noreferrer">{l}</a></span>)}</p>}
            </div>
          </Reveal>
          {inject && inject.after === i + 1 && inject.node}
        </div>
      ))}
      <Reveal as="section" className="ed faq" id="faq">
        <div className="edh"><span className="num" aria-hidden="true">{String(sections.length + 1).padStart(2, '0')}</span><p className="kick">Quick answers</p><h2>Frequently Asked <em className="gt">Questions</em></h2></div>
        <div className="edb">
          {faqs.map(([q, a]) => (
            <details key={q} className="qa"><summary><h3>{q}</h3><span className="pm" aria-hidden="true" /></summary><p>{a}</p></details>
          ))}
        </div>
      </Reveal>
    </>
  )
}
