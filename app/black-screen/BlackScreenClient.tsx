'use client'

import { useState } from 'react'
import ToolPage, { primary, exitButton } from '../../components/ToolPage'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

export default function BlackScreenClient() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  useFullscreenOverlay(isFullscreen, () => setIsFullscreen(false))
  const start = () => setIsFullscreen(true)

  return (
    <>
      {isFullscreen && (
        <div className="fixed inset-0 z-50 cursor-pointer bg-black" onClick={() => setIsFullscreen(false)}>
          <button type="button" className={`absolute bottom-8 left-1/2 w-max max-w-[92vw] -translate-x-1/2 text-sm opacity-60 hover:opacity-100 focus:opacity-100 ${exitButton}`}>
            Look for lit dots and edge glow. Click or press Esc to exit
          </button>
        </div>
      )}

      <ToolPage
        href="/black-screen"
        title="Black Screen Test: Check Stuck Pixels and Backlight Bleed"
        accent="Black Screen"
        lead="Free full-screen black test. Look for stuck pixels, backlight bleeding and uneven areas that are easy to miss during normal use."
        limits={[
          'It does not measure black level or contrast ratio.',
          'Room light and viewing angle change how much glow you see.',
          'A long camera exposure can make backlight bleed look far worse than it is.',
          'It cannot say whether the glow is within the maker’s tolerance.',
        ]}
        sections={sections}
        faqs={faqs}
        cta={{ heading: 'Test Your Display Now', text: 'Check for stuck pixels and backlight bleeding. Free, with no signup.', label: 'Start Black Screen Test', onClick: start }}
        relatedHeading="Complete Your Display Testing"
        related={[
          ['/white-screen', 'Find dark dead pixels and check brightness uniformity on pure white.'],
          ['/dead-pixel-test', 'Cycle through solid colors to look for dead and stuck pixels.'],
          ['/pixel-fixer', 'Try to unstick a stuck pixel with rapid color flashing. Contains flashing light.'],
        ]}
      >
        <button type="button" onClick={start} className={primary}>Start Black Screen Test</button>
        <p className="mt-4 text-sm text-brand-muted">Free, no signup, no download. Press Esc or click to close.</p>
      </ToolPage>
    </>
  )
}
