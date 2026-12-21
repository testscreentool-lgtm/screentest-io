export type Faq = [question: string, answer: string]
export type Section = {
  h: string
  p?: string[]
  list?: string[]
  table?: { head: string[]; rows: string[][] }
  after?: string[]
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

const card = 'mb-12 bg-white rounded-xl p-6 md:p-8 shadow-lg'
const h2 = 'text-2xl md:text-3xl font-bold text-gray-900 mb-4'
const para = 'text-gray-700 leading-relaxed mb-4'

// brand: the 2.0 panel style, for pages already moved to the new design
export default function Article({ sections, faqs, brand }: { sections: Section[]; faqs: Faq[]; brand?: boolean }) {
  const panel = brand ? 'mb-6 rounded-2xl border border-brand-line bg-white p-6 md:p-8' : card
  return (
    <>
      {sections.map((s) => (
        <section key={s.h} className={panel}>
          <h2 className={h2}>{s.h}</h2>
          {s.p?.map((t) => <p key={t} className={para}>{t}</p>)}
          {s.list && (
            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
              {s.list.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
          {s.table && (
            <div className="overflow-x-auto mb-4" tabIndex={0} role="region" aria-label={s.h}>
              <table className="w-full text-left text-gray-700 border-collapse">
                <thead>
                  <tr>{s.table.head.map((t) => <th key={t} scope="col" className="border-b-2 border-gray-300 p-2">{t}</th>)}</tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r) => (
                    <tr key={r[0]}>{r.map((t, i) => <td key={i} className="border-b border-gray-200 p-2 align-top">{t}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.after?.map((t) => <p key={t} className={para}>{t}</p>)}
        </section>
      ))}
      <section className={panel}>
        <h2 className={h2}>Frequently Asked Questions</h2>
        {faqs.map(([q, a]) => (
          <div key={q} className="mb-6 last:mb-0">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{q}</h3>
            <p className="text-gray-700 leading-relaxed">{a}</p>
          </div>
        ))}
      </section>
    </>
  )
}
