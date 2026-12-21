'use client'

import { useState, useEffect } from 'react'
import ToolPage, { primary } from '../../components/ToolPage'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

export default function DeadPixelTestClient() {
  const colors = [
    { name: 'Black', value: '#000000', description: 'Detect bright stuck pixels (white, red, green, blue)' },
    { name: 'White', value: '#FFFFFF', description: 'Detect dead pixels (black) and dark stuck pixels' },
    { name: 'Red', value: '#FF0000', description: 'Detect cyan/blue-green stuck pixels' },
    { name: 'Green', value: '#00FF00', description: 'Detect magenta/pink stuck pixels' },
    { name: 'Blue', value: '#0000FF', description: 'Detect yellow/orange stuck pixels' },
    { name: 'Gray', value: '#808080', description: 'Detect contrast issues and stuck pixels' },
  ]

  const [currentColorIndex, setCurrentColorIndex] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  useFullscreenOverlay(isFullscreen, () => setIsFullscreen(false))

  // Arrow keys to cycle colors
  useEffect(() => {
    if (!isFullscreen) return
    
    const handleArrow = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextColor()
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        previousColor()
      }
    }
    document.addEventListener('keydown', handleArrow)
    return () => document.removeEventListener('keydown', handleArrow)
  }, [isFullscreen, currentColorIndex])

  const enterFullscreen = (index = 0) => {
    setIsFullscreen(true)
    setCurrentColorIndex(index)
  }

  const exitFullscreen = () => {
    setIsFullscreen(false)
  }

  const nextColor = () => {
    setCurrentColorIndex((prev) => (prev + 1) % colors.length)
  }

  const previousColor = () => {
    setCurrentColorIndex((prev) => (prev - 1 + colors.length) % colors.length)
  }

  const handleFullscreenClick = () => {
    nextColor()
  }

  return (
    <>
      {/* Fullscreen Test Tool */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Dead pixel test"
          className="fixed inset-0 z-50 cursor-pointer"
          style={{ backgroundColor: colors[currentColorIndex].value }}
          onClick={handleFullscreenClick}
        >
          {/* Instructions Overlay */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-80 px-6 py-3 rounded-lg">
            <p className="text-white font-medium text-center">
              {colors[currentColorIndex].name} • {colors[currentColorIndex].description}
            </p>
          </div>

          {/* Navigation Instructions */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-80 px-6 py-3 rounded-lg">
            <p className="text-white font-medium text-center text-sm">
              Click or → Arrow for next color • Press <kbd className="bg-gray-600 px-2 py-1 rounded">ESC</kbd> to exit
            </p>
          </div>

          {/* Color Counter */}
          <div className="absolute top-4 right-4 bg-black bg-opacity-80 px-4 py-2 rounded-lg">
            <p className="text-white font-bold">
              {currentColorIndex + 1} / {colors.length}
            </p>
          </div>

          {/* Exit Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              exitFullscreen()
            }}
            className="absolute bottom-4 right-4 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Exit Test
          </button>
        </div>
      )}

      <ToolPage
        href="/dead-pixel-test"
        title="Dead Pixel Test Tool"
        accent="Dead Pixel"
        lead="Solid full-screen colors to help you find dead and stuck pixels by eye. Useful for new purchases, warranty claims and used devices."
        limits={[
          'It does not detect faults automatically. You find them by looking.',
          'It cannot certify a screen against ISO 9241-307 or any other standard.',
          'It cannot tell you whether your warranty or return policy covers a defect.',
          'It cannot repair a pixel.',
        ]}
        sections={sections}
        faqs={faqs}
        cta={{ heading: 'Test Your Display Now', text: 'Free visual test for monitors, laptops and phones. Run it while you can still return the screen.', label: 'Start Dead Pixel Test', onClick: () => enterFullscreen() }}
        relatedHeading="Related Screen Testing Tools"
        related={[
          ['/pixel-fixer', 'Try to unstick a stuck pixel (not a dead one) with color cycling. Contains flashing light.'],
          ['/monitor-test', 'A series of full-screen patterns for checking colors, gray levels and uniformity by eye.'],
          ['/black-screen', 'Pure black full screen to look for bright stuck pixels and backlight bleed.'],
        ]}
      >
        <button type="button" onClick={() => enterFullscreen()} className={primary}>Start Dead Pixel Test</button>
        <p className="mb-2 mt-5 text-sm text-brand-muted">Or start on a color:</p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {colors.map((c, i) => (
              <button key={c.name} type="button" onClick={() => enterFullscreen(i)} aria-label={`Start on ${c.name}`} className="rounded-[10px] border border-brand-line bg-white p-1.5 hover:border-brand-blue">
                <span className="block h-10 rounded-md border border-brand-line" style={{ backgroundColor: c.value }} />
                <span className="mt-1 block text-sm font-medium">{c.name}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-brand-muted">No download. Takes a few minutes. Press Esc or use the Exit button to close.</p>
        </ToolPage>
    </>
  )
}
