'use client'

import { useState } from 'react'
import Article from '../../components/Article'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

type BrightnessLevel = 0 | 25 | 50 | 75 | 100

export default function BrightnessTestClient() {
  const [brightnessLevel, setBrightnessLevel] = useState<BrightnessLevel>(100)
  const [showFullscreen, setShowFullscreen] = useState(false)
  useFullscreenOverlay(showFullscreen, () => setShowFullscreen(false))

  const brightnessDescriptions = {
    0: { desc: 'Black (0% shade)', use: 'Check for glow and stuck pixels' },
    25: { desc: 'Dark gray (25% shade)', use: 'Check shadow uniformity' },
    50: { desc: 'Middle gray (50% shade)', use: 'Check for patches and banding' },
    75: { desc: 'Light gray (75% shade)', use: 'Check for tint and uneven areas' },
    100: { desc: 'White (100% shade)', use: 'Check for dark dots and tint' }
  }

  const enterFullscreen = () => {
    setShowFullscreen(true)
    document.body.style.overflow = 'hidden'
  }

  const exitFullscreen = () => {
    setShowFullscreen(false)
    document.body.style.overflow = 'auto'
  }

  if (showFullscreen) {
    return (
      <div 
        className="fixed inset-0 z-50 flex flex-col items-center justify-center"
        style={{ 
          backgroundColor: `hsl(0 0% ${brightnessLevel}%)`,
          transition: 'background-color 0.3s ease'
        }}
      >
        <div className="absolute top-4 left-0 right-0 flex flex-col items-center gap-4 z-10">
          <div className="bg-black/80 text-white px-6 py-3 rounded-lg backdrop-blur-sm">
            <p className="text-lg font-semibold">{brightnessDescriptions[brightnessLevel].desc}</p>
            <p className="text-sm text-gray-300">{brightnessDescriptions[brightnessLevel].use}</p>
          </div>
          
          <div className="bg-black/80 px-6 py-4 rounded-lg backdrop-blur-sm flex items-center gap-4">
            <label className="text-white text-sm font-medium">Test shade:</label>
            <input
              type="range"
              aria-label="Test shade level"
              min="0"
              max="100"
              step="25"
              value={brightnessLevel}
              onChange={(e) => setBrightnessLevel(Number(e.target.value) as BrightnessLevel)}
              className="w-64 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <span className="text-white text-sm font-mono min-w-[60px]">{brightnessLevel}% shade</span>
          </div>

          <button
            onClick={exitFullscreen}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Exit Test (ESC)
          </button>
        </div>
      </div>
    )
  }


  return (
    <>

      <div className="min-h-screen bg-gray-50">
        <article className="max-w-4xl mx-auto px-4 py-8">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Monitor Brightness Test: Check and Adjust Screen Brightness
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Visual brightness and uniformity check in your browser. It shows test shades; it does not measure nits or HDR output.
            </p>

            <div className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-xl p-8 shadow-xl mb-6">
              <h2 className="text-2xl font-bold mb-3">Interactive Brightness Test</h2>
              <p className="text-lg mb-6 text-yellow-50">
                View 5 shades from black to full white. Check uniformity and find a comfortable brightness setting.
              </p>
              <button 
                onClick={enterFullscreen}
                className="bg-white text-orange-700 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                Start Brightness Test →
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
              <span>✓ 100% Free</span>
              <span>✓ 5 Test Shades</span>
              <span>✓ Visual Check</span>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
        <Article sections={sections} faqs={faqs} />

            <section className="mb-12">
              <div className="bg-gradient-to-r from-orange-600 to-red-700 text-white rounded-2xl p-8 shadow-xl">
                <h2 className="text-3xl font-bold mb-4">Test Your Brightness Now</h2>
                <p className="text-orange-100 mb-6 text-lg">
                  Find a comfortable brightness setting and check how evenly your screen lights up.
                </p>
                <button
                  onClick={enterFullscreen}
                  className="bg-white text-orange-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg text-lg"
                >
                  Start Brightness Test →
                </button>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Complete Display Testing Suite
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                <a href="/contrast-test" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-orange-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">Contrast Test</h3>
                  <p className="text-sm text-gray-600">Check gray steps, black levels and gamma by eye.</p>
                </a>

                <a href="/black-screen-test" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-orange-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">Black Screen Test</h3>
                  <p className="text-sm text-gray-600">Check for stuck pixels and backlight bleeding on pure black.</p>
                </a>

                <a href="/color-test" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-orange-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">Color Test</h3>
                  <p className="text-sm text-gray-600">View RGB and CMY colors full screen to spot tint and patches.</p>
                </a>
              </div>
            </section>
          </div>
        </article>
      </div>
    </>
  )
}
