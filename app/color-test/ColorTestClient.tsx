'use client'

import { useState } from 'react'
import ToolPage, { exitButton } from '../../components/ToolPage'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

const colors = [
  { name: 'Red', bg: 'bg-red-600', hex: '#DC2626' },
  { name: 'Green', bg: 'bg-green-600', hex: '#16A34A' },
  { name: 'Blue', bg: 'bg-blue-600', hex: '#2563EB' },
  { name: 'Yellow', bg: 'bg-yellow-400', hex: '#FACC15' },
  { name: 'Cyan', bg: 'bg-cyan-400', hex: '#22D3EE' },
  { name: 'Magenta', bg: 'bg-fuchsia-600', hex: '#C026D3' },
  { name: 'Black', bg: 'bg-black', hex: '#000000' },
  { name: 'White', bg: 'bg-white', hex: '#FFFFFF' },
  { name: 'Gray', bg: 'bg-gray-500', hex: '#6B7280' },
]

export default function ColorTestPage() {
  const [open, setOpen] = useState(false)
  const [color, setColor] = useState(colors[0])
  useFullscreenOverlay(open, () => setOpen(false))

  return (
    <>
      {open && (
        <div className={`fixed inset-0 z-50 ${color.bg}`}>
          <button type="button" onClick={() => setOpen(false)} className={`absolute bottom-8 left-1/2 w-max -translate-x-1/2 ${exitButton}`}>Exit full screen (Esc)</button>
        </div>
      )}

      <ToolPage
        href="/color-test"
        title="RGB Color Accuracy Test: Visual Screen Color Check"
        accent="Color Accuracy"
        lead="View 9 full-screen colors (RGB, CMY, black, white and gray) and check them by eye for tint and patches. It does not measure accuracy."
        limits={[
          'It does not measure color accuracy or Delta E, and it cannot calibrate your screen. That needs a colorimeter.',
          'Night light, adaptive color and vivid picture modes change what you see.',
          'Comparing two screens by eye is not reliable for matching colors.',
          'It cannot tell you which color profile your screen or software is using.',
        ]}
        sections={sections}
        faqs={faqs}
        relatedHeading="Related Testing Tools"
        related={[
          ['/dead-pixel-test', 'Cycle through solid colors to look for dead and stuck pixels.'],
          ['/brightness-test', 'Check brightness levels and uniformity.'],
          ['/contrast-test', 'Check gray steps and black levels by eye.'],
        ]}
      >
        <p className="mb-2 font-semibold">Select a color to test</p>
        <div className="grid grid-cols-3 gap-2 md:grid-cols-5">
          {colors.map((c) => (
            <button key={c.name} type="button" onClick={() => { setColor(c); setOpen(true) }} className="rounded-[10px] border border-brand-line bg-white p-1.5 hover:border-brand-blue">
              <span className={`block h-12 rounded-md border border-brand-line ${c.bg}`} />
              <span className="mt-1 block text-sm font-medium">{c.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-brand-muted">9 test colors. Press Esc or use the Exit button to close.</p>
      </ToolPage>
    </>
  )
}
