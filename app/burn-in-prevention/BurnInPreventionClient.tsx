'use client'

import { useState, useEffect } from 'react'
import Article from '../../components/Article'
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
      
      <div className="min-h-screen bg-gray-50">
        {isRunning && (
          <div className="fixed inset-0 z-50 bg-black">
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
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
              <button
                onClick={stopPrevention}
                className="bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition font-semibold shadow-lg"
              >
                Stop Burn-in Prevention
              </button>
            </div>
          </div>
        )}

        <article className="max-w-4xl mx-auto px-4 py-8">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Burn-in Prevention: Protect OLED Displays from Image Retention
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              A moving screensaver pattern that avoids a static image on idle OLED screens. It lowers risk but cannot prevent or reverse burn-in.
            </p>

            <button
              onClick={startPrevention}
              className="bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition shadow-lg"
            >
              Start Burn-in Prevention →
            </button>

            <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-gray-600">
              <span>✓ Moving Patterns</span>
              <span>✓ OLED Protection</span>
              <span>✓ Automated Refresh</span>
              <span>✓ Runs in Your Browser</span>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
        <Article sections={sections} faqs={faqs} />

            {/* CTA Section */}
            <section className="mb-12">
              <div className="bg-gradient-to-r from-red-600 to-orange-700 text-white rounded-2xl p-8 shadow-xl">
                <h2 className="text-3xl font-bold mb-4">Start Protection Now</h2>
                <p className="text-red-100 mb-6 text-lg">
                  Run a free moving pattern while your OLED screen is idle.
                </p>
                <button
                  onClick={startPrevention}
                  className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg text-lg"
                >
                  Start Burn-in Prevention →
                </button>
              </div>
            </section>

            {/* Related Tools */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Related Display Protection
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                <a href="/black-screen" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-red-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">Black Screen Test</h3>
                  <p className="text-sm text-gray-600">Test OLED for existing burn-in with black background.</p>
                </a>

                <a href="/pixel-fixer" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-red-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">Pixel Fixer</h3>
                  <p className="text-sm text-gray-600">Try to unstick a stuck pixel. Contains flashing light.</p>
                </a>

                <a href="/brightness-test" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-red-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">Brightness Test</h3>
                  <p className="text-sm text-gray-600">Check your brightness setting; lower brightness reduces wear.</p>
                </a>
              </div>
            </section>
          </div>
        </article>
      </div>
    </>
  )
}
