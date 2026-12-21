'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Article from '../../components/Article'
import { ToolIcon } from '../../components/tools'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

const primary = 'min-h-[48px] rounded-[10px] bg-brand-blue px-7 font-semibold text-white hover:brightness-110'

const related = [
  { href: '/pixel-fixer', name: 'Pixel Fixer', text: 'Try to unstick a stuck pixel (not a dead one) with color cycling. Contains flashing light.' },
  { href: '/monitor-test', name: 'Monitor Test', text: 'A series of full-screen patterns for checking colors, gray levels and uniformity by eye.' },
  { href: '/black-screen', name: 'Black Screen Test', text: 'Pure black fullscreen to detect bright stuck pixels, OLED black levels, and backlight bleed.' },
]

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
      {/* Schema Markup */}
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

      {/* Main Content */}
      <article className="mx-auto max-w-4xl px-4 py-6 md:py-10">
        <nav aria-label="Breadcrumb" className="mb-3 text-sm text-brand-muted">
          <Link href="/" className="underline">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Dead Pixel Test</span>
        </nav>

        {/* Tool Launch Section */}
        <section className="mb-6 rounded-2xl border border-brand-line bg-white p-5 md:p-8">
          <h1 className="mb-3 text-3xl font-extrabold sm:text-[38px]"><span className="text-brand-rasp">Dead Pixel</span> Test Tool</h1>
          <p className="mb-5 max-w-[60ch] text-brand-muted">
            Solid full-screen colors to help you find dead and stuck pixels by eye. Useful for new purchases, warranty claims and used devices.
          </p>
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
        </section>

        <Article sections={sections} faqs={faqs} brand />

        {/* CTA Section */}
        <section className="mb-10 rounded-2xl border border-brand-line bg-brand-tint p-6 md:p-8">
          <h2 className="mb-3 text-2xl font-bold">Test Your Display Now</h2>
          <p className="mb-5 text-brand-muted">
            Free visual test for monitors, laptops and phones. Run it while you can still return the screen.
          </p>
          <button type="button" onClick={() => enterFullscreen()} className={primary}>Start Dead Pixel Test</button>
        </section>

        {/* Related Tools */}
        <section>
          <h2 className="mb-4 text-2xl font-bold">Related Screen Testing Tools</h2>
          <ul className="border-t border-brand-line">
            {related.map((r) => (
              <li key={r.href} className="border-b border-brand-line">
                <Link href={r.href} className="flex items-start gap-3 py-4 hover:bg-white">
                  <ToolIcon href={r.href} className="mt-1 text-brand-blue" />
                  <span>
                    <span className="block font-semibold text-brand-blue">{r.name}</span>
                    <span className="block text-brand-muted">{r.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  )
}
