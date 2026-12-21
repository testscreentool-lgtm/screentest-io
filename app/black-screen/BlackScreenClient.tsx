'use client'

import { useState } from 'react'
import Article from '../../components/Article'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

export default function BlackScreenClient() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  useFullscreenOverlay(isFullscreen, () => setIsFullscreen(false))

  const startTest = () => setIsFullscreen(true)

  const stopTest = () => setIsFullscreen(false)





  return (
    <>
      
      {isFullscreen && (
        <div 
          className="fixed inset-0 bg-black z-50 cursor-pointer"
          onClick={stopTest}
        >
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="bg-gray-500 bg-opacity-75 rounded-lg p-4">
              <div className="text-white text-center text-sm">
                Look for bright spots (dead pixels) and edge glow (backlight bleeding) | Click to exit
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-gray-50">
        <article className="max-w-4xl mx-auto px-4 py-8">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Black Screen Test: Check Stuck Pixels and Backlight Bleed
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Free full-screen black test. Look for stuck pixels, backlight bleeding and uneven areas that are easy to miss during normal use.
            </p>

            <button
              onClick={startTest}
              className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition shadow-lg mb-6"
            >
              Start Black Screen Test →
            </button>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
              <span>✓ 100% Free</span>
              <span>✓ No Signup</span>
              <span>✓ Works Instantly</span>
              <span>✓ All Devices</span>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
        <Article sections={sections} faqs={faqs} />

            <section className="mb-12">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-2xl p-8 shadow-xl">
                <h2 className="text-3xl font-bold mb-4">Test Your Display Now</h2>
                <p className="text-indigo-100 mb-6 text-lg">
                  Check for stuck pixels and backlight bleeding. Completely free, works on all devices.
                </p>
                <button
                  onClick={startTest}
                  className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg text-lg"
                >
                  Start Black Screen Test →
                </button>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Complete Your Display Testing
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                <a href="/white-screen" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-indigo-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">White Screen Test</h3>
                  <p className="text-sm text-gray-600">Find dark dead pixels and check brightness uniformity with pure white display.</p>
                </a>

                <a href="/dead-pixel-test" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-indigo-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">Dead Pixel Test</h3>
                  <p className="text-sm text-gray-600">Cycle through all colors to identify dead and stuck pixels quickly.</p>
                </a>

                <a href="/pixel-fixer" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-indigo-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">Pixel Fixer</h3>
                  <p className="text-sm text-gray-600">Try to unstick a stuck pixel with rapid color flashing. Contains flashing light.</p>
                </a>
              </div>
            </section>
          </div>
        </article>
      </div>
    </>
  )
}
