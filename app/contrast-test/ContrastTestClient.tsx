'use client'

import { useState } from 'react'
import Article from '../../components/Article'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

type TestPattern = 'black-white' | 'gray-scale' | 'checkerboard' | 'gradient' | 'gamma'

export default function ContrastTestClient() {
  const [testPattern, setTestPattern] = useState<TestPattern>('black-white')
  const [showFullscreen, setShowFullscreen] = useState(false)
  useFullscreenOverlay(showFullscreen, () => setShowFullscreen(false))

  const patterns = {
    'black-white': { name: 'Black & White Blocks', desc: 'Compare pure black and white' },
    'gray-scale': { name: 'Gray Scale Ramp', desc: 'Verify shadow and highlight detail' },
    'checkerboard': { name: 'Checkerboard Pattern', desc: 'Test local contrast and uniformity' },
    'gradient': { name: 'Smooth Gradient', desc: 'Check for banding and gamma accuracy' },
    'gamma': { name: 'Gamma 2.2 Test', desc: 'Rough visual gamma check' }
  }

  const renderPattern = () => {
    switch (testPattern) {
      case 'black-white':
        return (
          <div className="w-full h-full flex">
            <div className="flex-1 bg-black" />
            <div className="flex-1 bg-white" />
          </div>
        )
      case 'gray-scale':
        return (
          <div className="w-full h-full flex">
            {[0, 32, 64, 96, 128, 160, 192, 224, 255].map((level) => (
              <div
                key={level}
                className="flex-1"
                style={{ backgroundColor: `rgb(${level}, ${level}, ${level})` }}
              />
            ))}
          </div>
        )
      case 'checkerboard':
        return (
          <div className="w-full h-full grid grid-cols-16 grid-rows-9">
            {Array.from({ length: 144 }).map((_, i) => (
              <div
                key={i}
                className={`${(Math.floor(i / 16) + i) % 2 === 0 ? 'bg-black' : 'bg-white'}`}
              />
            ))}
          </div>
        )
      case 'gradient':
        return (
          <div
            className="w-full h-full"
            style={{
              background: 'linear-gradient(to right, rgb(0,0,0), rgb(255,255,255))'
            }}
          />
        )
      case 'gamma':
        return (
          <div className="w-full h-full bg-gray-500 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg max-w-2xl">
              <p className="text-black text-lg mb-4 font-semibold">
                Gamma 2.2 Test Pattern
              </p>
              <div className="space-y-4">
                {[
                  { level: 48, label: '48% Gray (Most Important)' },
                  { level: 25, label: '25% Gray' },
                  { level: 10, label: '10% Gray' }
                ].map(({ level, label }) => (
                  <div key={level}>
                    <p className="text-black text-sm mb-2">{label}</p>
                    <div className="flex h-24 border-2 border-black">
                      <div
                        className="flex-1"
                        style={{
                          backgroundColor: `rgb(${level * 2.55}, ${level * 2.55}, ${level * 2.55})`
                        }}
                      />
                      <div className="flex-1 relative">
                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundImage: `repeating-linear-gradient(0deg, black 0px, black 1px, white 1px, white 2px)`,
                            opacity: level / 100
                          }}
                        />
                      </div>
                    </div>
                    <p className="text-black text-xs mt-1">
                      Solid block should match striped pattern at correct gamma
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
    }
  }

  const enterFullscreen = () => {
    setShowFullscreen(true)
    document.body.style.overflow = 'hidden'
  }

  const exitFullscreen = () => {
    setShowFullscreen(false)
    document.body.style.overflow = 'auto'
  }

  return (
    <>
      {/* Schema Markup */}
      {/* Fullscreen Test */}
      {showFullscreen && (
        <div className="fixed inset-0 z-50" onClick={exitFullscreen}>
          {renderPattern()}
        </div>
      )}

      <article className="max-w-4xl mx-auto px-4 py-12">
        
        {/* Tool Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-xl p-8 shadow-xl">
            <h1 className="text-4xl font-bold mb-4">Contrast Test</h1>
            <p className="text-xl mb-6">
              Check black levels, gray steps and gamma by eye. These patterns do not measure contrast ratio.
            </p>

            {/* Pattern Selection */}
            <div className="bg-white rounded-lg p-6 mb-6">
              <label className="block text-gray-900 font-semibold mb-3 text-lg">
                Select Test Pattern:
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                {(Object.keys(patterns) as TestPattern[]).map((pattern) => (
                  <button
                    key={pattern}
                    onClick={() => setTestPattern(pattern)}
                    className={`p-4 rounded-lg font-semibold transition-colors text-left ${
                      testPattern === pattern
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    <div className="font-bold mb-1">{patterns[pattern].name}</div>
                    <div className="text-sm opacity-90">{patterns[pattern].desc}</div>
                  </button>
                ))}
              </div>

              <button
                onClick={enterFullscreen}
                className="w-full bg-indigo-600 text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-indigo-700 transition-colors"
              >
                🎨 Test Pattern in Fullscreen
              </button>
            </div>

            <div className="bg-indigo-100 border-l-4 border-indigo-400 p-4 text-gray-900 rounded">
              <p className="font-semibold mb-2">Testing Tips:</p>
              <ul className="text-sm space-y-1">
                <li>• Test in completely dark room for accurate black level assessment</li>
                <li>• IPS blacks often look grayish in a dark room; VA blacks are usually deeper</li>
                <li>• OLED pixels switch off to show black</li>
                <li>• Compare native contrast figures, not "dynamic contrast"</li>
              </ul>
            </div>
          </div>
        </section>

        <Article sections={sections} faqs={faqs} />

        {/* CTA Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Test Your Monitor Contrast</h2>
            <p className="text-lg mb-6">
              Look at black levels, gray steps and gamma on your own screen.
            </p>
            <button 
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' })
                setTimeout(() => enterFullscreen(), 500)
              }}
              className="bg-white text-purple-600 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors"
            >
              Run Contrast Test →
            </button>
          </div>
        </section>

        {/* Related Tools */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Related Display Tests</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Brightness Test</h3>
              <p className="text-gray-600 mb-4">
                Check brightness uniformity and learn what nits and DisplayHDR mean.
              </p>
              <a href="/brightness-test" className="text-purple-600 hover:text-purple-800 font-medium">
                Test Brightness →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Black Screen Test</h3>
              <p className="text-gray-600 mb-4">
                Detect backlight bleed, test black level quality, compare IPS glow vs VA vs OLED blacks.
              </p>
              <a href="/black-screen-test" className="text-purple-600 hover:text-purple-800 font-medium">
                Test Black Level →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Monitor Test</h3>
              <p className="text-gray-600 mb-4">
                Eight full-screen patterns for a visual monitor check.
              </p>
              <a href="/monitor-test" className="text-purple-600 hover:text-purple-800 font-medium">
                Full Monitor Test →
              </a>
            </div>
          </div>
        </section>

      </article>
    </>
  )
}
