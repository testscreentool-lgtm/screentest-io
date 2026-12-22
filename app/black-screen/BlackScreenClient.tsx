'use client'

import { useState } from 'react'
import FieldControls from '../../components/FieldControls'
import ToolPage, { primary } from '../../components/ToolPage'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

export default function BlackScreenClient() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [tap, setTap] = useState(true)
  useFullscreenOverlay(isFullscreen, () => setIsFullscreen(false))
  const start = () => setIsFullscreen(true)

  return (
    <>
      {isFullscreen && (
        <div className="ft-field cursor-pointer bg-black" onClick={() => tap && setIsFullscreen(false)}>
          <FieldControls onExit={() => setIsFullscreen(false)} hint="Look for lit dots and edge glow. Press Esc, or tap, to exit" tapToggle={{ value: tap, set: setTap }} />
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
          ['/pixel-fixer', 'Try to unstick a stuck pixel by stepping a colour patch over it. No rapid flashing.'],
        ]}
      >
        <button type="button" onClick={start} className={primary}>Start Black Screen Test</button>
        <p className="mt-4 text-sm text-brand-muted">Free, no signup, no download. Press Esc or click to close.</p>
      </ToolPage>
    </>
  )
}
