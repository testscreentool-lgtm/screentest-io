'use client'

import { useState } from 'react'
import Article from '../../components/Article'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

export default function WhiteScreenClient() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  useFullscreenOverlay(isFullscreen, () => setIsFullscreen(false))

  const enterFullscreen = () => setIsFullscreen(true)

  const exitFullscreen = () => setIsFullscreen(false)



  return (
    <>
      
      <div className="min-h-screen bg-gray-50">
        {/* White Screen Fullscreen Mode */}
        {isFullscreen && (
          <div className="fixed inset-0 bg-white z-50 cursor-pointer" onClick={exitFullscreen}>
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-lg opacity-75 hover:opacity-100 transition">
              Click anywhere or press ESC to exit
            </div>
          </div>
        )}

        {/* Article Content */}
        <article className="max-w-4xl mx-auto px-4 py-8">
          {/* Hero Section */}
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              White Screen Test: Detect Dark Dead Pixels
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Spot dark dead pixels, uneven brightness and tint in full screen.
            </p>

            {/* CTA Button */}
            <button
              onClick={enterFullscreen}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
            >
              Start White Screen Test →
            </button>

            {/* Quick Stats */}
            <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-gray-600">
              <span className="flex items-center gap-2">✓ 100% Free</span>
              <span className="flex items-center gap-2">✓ No Signup</span>
              <span className="flex items-center gap-2">✓ Works Instantly</span>
              <span className="flex items-center gap-2">✓ All Devices</span>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
            {/* Main Content */}
        <Article sections={sections} faqs={faqs} />

            {/* CTA Section */}
            <section className="mb-12">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-8 shadow-xl">
                <h2 className="text-3xl font-bold mb-4">Test Your Display Now</h2>
                <p className="text-blue-100 mb-6 text-lg">
                  Check for dark dead pixels and uneven brightness. Completely free, works on all devices, no signup required.
                </p>
                <button
                  onClick={enterFullscreen}
                  className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg text-lg"
                >
                  Start White Screen Test →
                </button>
              </div>
            </section>

            {/* Related Tools */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Complete Your Display Testing
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                <a href="/black-screen" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-blue-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">Black Screen Test</h3>
                  <p className="text-sm text-gray-600">Find stuck pixels and backlight bleeding.</p>
                </a>

                <a href="/dead-pixel-test" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-blue-400">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">Dead Pixel Test</h3>
                  <p className="text-sm text-gray-600">Cycle through all colors to identify dead and stuck pixels quickly.</p>
                </a>

                <a href="/pixel-fixer" className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:shadow-lg transition hover:border-blue-400">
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
