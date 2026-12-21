'use client'

import { useState } from 'react'
import ToolPage, { primary, exitButton } from '../../components/ToolPage'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

export default function WhiteScreenClient() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  useFullscreenOverlay(isFullscreen, () => setIsFullscreen(false))
  const start = () => setIsFullscreen(true)

  return (
    <>
      {isFullscreen && (
        <div className="fixed inset-0 z-50 cursor-pointer bg-white" onClick={() => setIsFullscreen(false)}>
          <button type="button" className={`absolute bottom-8 left-1/2 w-max -translate-x-1/2 opacity-75 hover:opacity-100 focus:opacity-100 ${exitButton}`}>
            Click anywhere or press Esc to exit
          </button>
        </div>
      )}

      <ToolPage
        href="/white-screen"
        title="White Screen Test: Detect Dark Dead Pixels"
        accent="White Screen"
        lead="Spot dark dead pixels, uneven brightness and tint in full screen."
        limits={[
          'It does not measure brightness in nits or put a number on uniformity. You judge what you see.',
          'A bright stuck pixel can be hard to see on white. Check black and solid colors too.',
          'A camera photo of a white screen often exaggerates uneven areas, so judge with your eyes.',
          'If your browser cannot enter full screen, its bars may hide part of the display.',
        ]}
        sections={sections}
        faqs={faqs}
        cta={{ heading: 'Test Your Display Now', text: 'Check for dark dead pixels and uneven brightness. Free, with no signup.', label: 'Start White Screen Test', onClick: start }}
        relatedHeading="Complete Your Display Testing"
        related={[
          ['/black-screen', 'Find stuck pixels and backlight bleeding.'],
          ['/dead-pixel-test', 'Cycle through solid colors to look for dead and stuck pixels.'],
          ['/pixel-fixer', 'Try to unstick a stuck pixel with rapid color flashing. Contains flashing light.'],
        ]}
      >
        <button type="button" onClick={start} className={primary}>Start White Screen Test</button>
        <p className="mt-4 text-sm text-brand-muted">Free, no signup, no download. Press Esc or click to close.</p>
      </ToolPage>
    </>
  )
}
