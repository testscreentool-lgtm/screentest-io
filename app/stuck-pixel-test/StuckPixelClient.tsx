'use client'

import { useState } from 'react'
import ToolPage, { primary } from '../../components/ToolPage'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'
import { sections, faqs } from './content'

const colors = [
  ['Black', '#000000'],
  ['Red', '#ff0000'],
  ['Green', '#00ff00'],
  ['Blue', '#0000ff'],
  ['White', '#ffffff'],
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

      <ToolPage
        href="/stuck-pixel-test"
        title="Stuck Pixel Test"
        accent="Stuck Pixel"
        lead="Show solid colors in full screen and look for a dot that stays lit in the wrong color."
        limits={[
          'It cannot tell you whether a stuck pixel will recover.',
          'It does not flash or repair anything.',
          'It cannot tell a fault from dirt stuck to the screen. Clean it and look again.',
          'It does not know your warranty’s pixel policy.',
        ]}
        sections={sections}
        faqs={faqs}
        relatedHeading="Related Tools"
        related={[
          ['/dead-pixel-test', 'Check for dots that stay dark as well as lit ones.'],
          ['/pixel-fixer', 'Try to unstick a lit pixel. Contains flashing light.'],
          ['/black-screen', 'Lit dots are easiest to see on pure black.'],
          ['/white-screen', 'Dark dots are easiest to see on pure white.'],
        ]}
      >
        <button type="button" onClick={() => { setIndex(0); setOpen(true) }} className={primary}>Start Stuck Pixel Test</button>
        <p className="mt-4 text-sm text-brand-muted">No download, free, no flashing.</p>
      </ToolPage>
    </>
  )
}
