'use client'

import { useState } from 'react'
import Link from 'next/link'
import Article from '../../components/Article'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'
import { sections, faqs } from './content'

const colors = [
  ['Black', '#000000'],
  ['Red', '#ff0000'],
  ['Green', '#00ff00'],
  ['Blue', '#0000ff'],
  ['White', '#ffffff'],
]

const related = [
  ['/dead-pixel-test', 'Dead Pixel Test'],
  ['/pixel-fixer', 'Pixel Fixer (flashing light)'],
  ['/black-screen', 'Black Screen Test'],
  ['/white-screen', 'White Screen Test'],
]

export default function StuckPixelClient() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  useFullscreenOverlay(open, () => setOpen(false))
  const step = (by: number) => setIndex((i) => (i + by + colors.length) % colors.length)

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50" style={{ background: colors[index][1] }}>
          <button
            type="button"
            autoFocus
            aria-label={`${colors[index][0]} screen. Activate for the next color.`}
            className="h-full w-full cursor-pointer"
            onClick={() => step(1)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') step(1)
              if (e.key === 'ArrowLeft') step(-1)
            }}
          />
          <p className="pointer-events-none absolute bottom-6 left-1/2 w-max max-w-[92vw] -translate-x-1/2 rounded-lg bg-gray-800 px-4 py-2 text-center text-sm text-white">
            {colors[index][0]} · click or arrow keys for next color · Esc to exit
          </p>
        </div>
      )}

      <article className="max-w-4xl mx-auto px-4 py-12">
        <section className="mb-12 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 p-8 text-white shadow-xl">
          <h1 className="text-4xl font-bold mb-4">Stuck Pixel Test</h1>
          <p className="text-xl mb-6">
            Show solid colors in full screen and look for a dot that stays lit in the wrong color.
          </p>
          <button
            type="button"
            onClick={() => {
              setIndex(0)
              setOpen(true)
            }}
            className="rounded-lg bg-white px-8 py-4 text-lg font-bold text-blue-700 shadow-lg hover:bg-gray-100"
          >
            Start Stuck Pixel Test
          </button>
          <p className="mt-4 text-sm">No download • Free • No flashing</p>
        </section>

        <Article sections={sections} faqs={faqs} />

        <nav aria-label="Related tools" className="rounded-xl bg-white p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Related Tools</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {related.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="block rounded-lg border-2 border-gray-200 p-4 font-semibold text-blue-700 hover:border-blue-400">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </>
  )
}
