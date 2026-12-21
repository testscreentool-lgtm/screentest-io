'use client'

import Link from 'next/link'
import { useState } from 'react'
import Article from '../../components/Article'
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

function ColorTestTool() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  useFullscreenOverlay(isFullscreen, () => setIsFullscreen(false))
  const [selectedColor, setSelectedColor] = useState(colors[0])

  const enterFullscreen = (color: typeof colors[0]) => {
    setSelectedColor(color)
    setIsFullscreen(true)
  }

  const exitFullscreen = () => setIsFullscreen(false)

  return (
    <>
      {isFullscreen ? (
        <div className={`fixed inset-0 ${selectedColor.bg} z-50 flex items-center justify-center`}>
          <button
            onClick={exitFullscreen}
            className={`absolute bottom-8 px-6 py-3 rounded-lg hover:opacity-80 transition ${
              selectedColor.name === 'Black' ? 'bg-white text-black' : 'bg-gray-900 text-white'
            }`}
          >
            Exit Fullscreen (Press ESC)
          </button>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 mb-8">
          <h2 className="text-white text-xl font-semibold mb-6 text-center">Select a Color to Test</h2>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
            {colors.map((color) => (
              <button
                key={color.name}
                onClick={() => enterFullscreen(color)}
                className={`${color.bg} rounded-xl p-6 hover:scale-105 transition-transform border-2 border-gray-600 hover:border-white`}
              >
                <div className="text-center">
                  <div className={`font-semibold ${color.name === 'Black' ? 'text-white' : color.name === 'White' || color.name === 'Yellow' || color.name === 'Cyan' || color.name === 'Green' ? 'text-gray-900' : 'text-white'}`}>
                    {color.name}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <p className="text-gray-400 text-sm mt-6 text-center">
            Click any color to test in fullscreen mode
          </p>
        </div>
      )}
    </>
  )
}


export default function ColorTestPage() {
  return (
    <>
      <article className="max-w-5xl mx-auto px-4 py-8">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            RGB Color Accuracy Test: Visual Screen Color Check
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            View 9 full-screen colors (RGB, CMY, black, white and gray) and check them by eye for tint and patches. It does not measure accuracy.
          </p>

          <ColorTestTool />

          <div className="flex items-center justify-center gap-6 text-sm text-gray-600 mt-6">
            <span>✓ 9 Test Colors</span>
            <span>✓ RGB + CMY</span>
            <span>✓ Delta E Standard</span>
            <span>✓ Visual Check</span>
          </div>
        </header>

        <div className="prose prose-lg max-w-none">
        <Article sections={sections} faqs={faqs} />

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Related Testing Tools
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Link href="/dead-pixel-test" className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition">
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">Dead Pixel Test</h3>
                <p className="text-sm text-gray-600">Cycle through solid colors to look for dead and stuck pixels.</p>
              </Link>

              <Link href="/brightness-test" className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition">
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">Brightness Test</h3>
                <p className="text-sm text-gray-600">Check brightness levels and uniformity.</p>
              </Link>

              <Link href="/contrast-test" className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition">
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">Contrast Test</h3>
                <p className="text-sm text-gray-600">Check gray steps and black levels by eye.</p>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  )
}
