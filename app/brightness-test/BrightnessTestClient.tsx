'use client'

import { useState } from 'react'
import ToolPage, { primary, exitButton } from '../../components/ToolPage'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

type BrightnessLevel = 0 | 25 | 50 | 75 | 100

const shades = {
  0: { desc: 'Black (0% shade)', use: 'Check for glow and stuck pixels' },
  25: { desc: 'Dark gray (25% shade)', use: 'Check shadow uniformity' },
  50: { desc: 'Middle gray (50% shade)', use: 'Check for patches and banding' },
  75: { desc: 'Light gray (75% shade)', use: 'Check for tint and uneven areas' },
  100: { desc: 'White (100% shade)', use: 'Check for dark dots and tint' },
}

export default function BrightnessTestClient() {
  const [level, setLevel] = useState<BrightnessLevel>(100)
  const [open, setOpen] = useState(false)
  useFullscreenOverlay(open, () => setOpen(false))
  const start = () => setOpen(true)

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50" style={{ backgroundColor: `hsl(0 0% ${level}%)` }}>
          <div className="absolute left-0 right-0 top-4 flex flex-col items-center gap-4 px-4">
            <div className="rounded-lg bg-black/80 px-6 py-3 text-white">
              <p className="text-lg font-semibold">{shades[level].desc}</p>
              <p className="text-sm text-gray-300">{shades[level].use}</p>
            </div>
            <div className="flex max-w-full items-center gap-4 rounded-lg bg-black/80 px-6 py-4">
              <input type="range" aria-label="Test shade level" min="0" max="100" step="25" value={level} onChange={(e) => setLevel(Number(e.target.value) as BrightnessLevel)} className="w-40 sm:w-64" />
              <span className="min-w-[5rem] font-mono text-sm text-white">{level}% shade</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} className={exitButton}>Exit test (Esc)</button>
          </div>
        </div>
      )}

      <ToolPage
        href="/brightness-test"
        title="Monitor Brightness Test: Check and Adjust Screen Brightness"
        accent="Brightness Test"
        lead="Visual brightness and uniformity check in your browser. It shows test shades; it does not measure nits or HDR output."
        limits={[
          'It does not measure nits or HDR output, and it does not change your screen’s brightness setting.',
          'How bright a shade looks depends on the room light around you.',
          'Automatic brightness or power saving can change the picture while you look. Turn them off to compare.',
          'Small differences between areas may need a measuring instrument to confirm.',
        ]}
        sections={sections}
        faqs={faqs}
        cta={{ heading: 'Test Your Brightness Now', text: 'Find a comfortable brightness setting and check how evenly your screen lights up.', label: 'Start Brightness Test', onClick: start }}
        relatedHeading="Complete Display Testing Suite"
        related={[
          ['/contrast-test', 'Check gray steps, black levels and gamma by eye.'],
          ['/black-screen', 'Check for stuck pixels and backlight bleeding on pure black.'],
          ['/color-test', 'View RGB and CMY colors full screen to spot tint and patches.'],
        ]}
      >
        <button type="button" onClick={start} className={primary}>Start Brightness Test</button>
        <p className="mt-4 text-sm text-brand-muted">Five shades from black to full white. Free and visual.</p>
      </ToolPage>
    </>
  )
}
