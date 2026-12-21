'use client'

import { useState, useEffect } from 'react'
import Article from '../../components/Article'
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

  // ESC key to exit fullscreen
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        exitFullscreen()
      }
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [isFullscreen])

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

  // Prevent body scroll in fullscreen
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isFullscreen])

  const enterFullscreen = () => {
    setIsFullscreen(true)
    setCurrentColorIndex(0)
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
      <article className="max-w-4xl mx-auto px-4 py-12">
        
        {/* Tool Launch Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl p-8 shadow-xl">
            <h1 className="text-4xl font-bold mb-4">Dead Pixel Test Tool</h1>
            <p className="text-xl mb-6">
              Solid full-screen colors to help you find dead and stuck pixels by eye. Useful for new purchases, warranty claims and used devices.
            </p>
            <button
              onClick={enterFullscreen}
              className="bg-white text-red-600 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              🔍 Start Dead Pixel Test
            </button>
            <p className="mt-4 text-sm opacity-90">
              No download • Works on all devices • Takes a few minutes • ESC to exit
            </p>
          </div>
        </section>

        <Article sections={sections} faqs={faqs} />

        {/* CTA Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-red-500 to-orange-600 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Test Your Display Now</h2>
            <p className="text-lg mb-6">
              Free visual test for monitors, laptops and phones. Run it while you can still return the screen.
            </p>
            <button 
              onClick={enterFullscreen}
              className="bg-white text-red-600 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors"
            >
              Start Dead Pixel Test →
            </button>
            <p className="mt-4 text-sm opacity-90">
              Works on all devices • No download • Visual check by eye
            </p>
          </div>
        </section>

        {/* Related Tools */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Related Screen Testing Tools</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Pixel Fixer</h3>
              <p className="text-gray-600 mb-4">
                Try to unstick a stuck pixel (not a dead one) with color cycling. Contains flashing light.
              </p>
              <a href="/pixel-fixer" className="text-red-600 hover:text-red-800 font-medium">
                Try Pixel Fixer →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Monitor Test</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive display testing: color accuracy, uniformity, refresh rate, response time, and more.
              </p>
              <a href="/monitor-test" className="text-red-600 hover:text-red-800 font-medium">
                Full Monitor Test →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Black Screen Test</h3>
              <p className="text-gray-600 mb-4">
                Pure black fullscreen to detect bright stuck pixels, OLED black levels, and backlight bleed.
              </p>
              <a href="/black-screen-test" className="text-red-600 hover:text-red-800 font-medium">
                Black Screen Test →
              </a>
            </div>
          </div>
        </section>

      </article>
    </>
  )
}
