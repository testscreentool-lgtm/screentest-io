'use client'

import { useState, useEffect } from 'react'
import FieldControls from '../../components/FieldControls'
import ToolPage, { primary } from '../../components/ToolPage'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

export default function BurnInPreventionClient() {
  const [isRunning, setIsRunning] = useState(false)
  useFullscreenOverlay(isRunning, () => setIsRunning(false))
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [colorIndex, setColorIndex] = useState(0)

  const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF']

  useEffect(() => {
    if (!isRunning) return
    
    const moveInterval = setInterval(() => {
      setPosition({
        x: Math.random() * (window.innerWidth - 100),
        y: Math.random() * (window.innerHeight - 100)
      })
    }, 3000)

    const colorInterval = setInterval(() => {
      setColorIndex(prev => (prev + 1) % colors.length)
    }, 1000)

    return () => {
      clearInterval(moveInterval)
      clearInterval(colorInterval)
    }
  }, [isRunning])

  const startPrevention = () => setIsRunning(true)

  const stopPrevention = () => setIsRunning(false)


  return (
    <>
      {isRunning && (
        <div className="ft-field bg-black">
          <div 
            className="absolute w-24 h-24 rounded-lg opacity-60"
            style={{ 
              left: `${position.x}px`, 
              top: `${position.y}px`,
              backgroundColor: colors[colorIndex],
              transition: 'all 3s ease-in-out',
              boxShadow: `0 0 40px ${colors[colorIndex]}`
            }}
          />
          <FieldControls onExit={stopPrevention} hint="Moving pattern running. Press Esc to stop" />
        </div>
      )}

      <ToolPage
        href="/burn-in-prevention"
        title="Screen Burn-In Test and Prevention for OLED"
        accent="Burn-In Test"
        lead="How to run a screen burn-in test by eye with a solid gray or white screen, plus a moving pattern that avoids holding a static image on an idle OLED screen. It cannot guarantee protection or reverse burn-in; turning the screen off is at least as effective."
        limits={[
          'It cannot guarantee that burn-in will not happen.',
          'It cannot reverse burn-in or show how worn your panel is.',
          'It does not replace your screen maker’s pixel refresh or panel care features.',
          'It does not stop your device from sleeping, and sleeping is fine.',
        ]}
        sections={sections}
        faqs={faqs}
        cta={{ heading: 'Start the Moving Pattern', text: 'Run a free moving pattern while your OLED screen is idle.', label: 'Start Burn-in Prevention', onClick: startPrevention }}
        relatedHeading="Related Display Tools"
        related={[
          ['/black-screen', 'Look at an OLED screen on a black background.'],
          ['/color-test', 'Full-screen colors can make an existing ghost image easier to see.'],
          ['/brightness-test', 'Check your brightness setting; lower brightness reduces wear.'],
        ]}
      >
        <button type="button" onClick={startPrevention} className={primary}>Start Burn-in Prevention</button>
        <p className="mt-4 text-sm text-brand-muted">Runs in your browser. Press Esc or use the Stop button to close.</p>
      </ToolPage>
    </>
  )
}
