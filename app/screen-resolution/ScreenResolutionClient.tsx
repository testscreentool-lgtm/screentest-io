'use client'

import { useState, useEffect } from 'react'
import Article from '../../components/Article'
import { sections, faqs } from './content'
import { ppi } from './ppi'

export default function ScreenResolutionClient() {
  const [resolution, setResolution] = useState<{ width: number; height: number; ratio: number } | null>(null)
  const [inches, setInches] = useState('')

  useEffect(() => {
    const read = () =>
      setResolution({
        width: Math.round(window.screen.width * window.devicePixelRatio),
        height: Math.round(window.screen.height * window.devicePixelRatio),
        ratio: Math.round(window.devicePixelRatio * 100) / 100,
      })
    read()
    window.addEventListener('resize', read)
    return () => window.removeEventListener('resize', read)
  }, [])

  const density = resolution && Number(inches) > 0 ? ppi(resolution.width, resolution.height, Number(inches)) : null


  return (
    <>
      
      <div className="min-h-screen bg-gray-50">
        <article className="max-w-4xl mx-auto px-4 py-8">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Screen Resolution Test: Check Resolution & Pixel Density
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              See the screen resolution your browser reports and calculate pixel density from your screen size.
            </p>

            <div className="min-h-[19rem] md:min-h-[12rem] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 md:p-8 border-2 border-blue-200 mb-6">
              {resolution && (
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-6 text-center">
                    <div className="text-4xl font-bold text-blue-700 mb-2">{resolution.width} × {resolution.height}</div>
                    <div className="text-gray-600">Estimated screen resolution (pixels)</div>
                    <div className="text-sm text-gray-500 mt-1">Device pixel ratio {resolution.ratio}</div>
                  </div>
                  <div className="bg-white rounded-lg p-6 text-center">
                    <label htmlFor="diagonal" className="block text-gray-700 font-semibold mb-2">Screen diagonal in inches</label>
                    <input id="diagonal" type="number" inputMode="decimal" min="1" step="0.1" placeholder="e.g. 24" value={inches} onChange={(e) => setInches(e.target.value)} className="w-32 rounded border-2 border-gray-300 px-3 py-2 text-center" />
                    <output htmlFor="diagonal" className="block text-2xl font-bold text-green-700 mt-2">{density ? `≈ ${density} PPI` : 'Enter size for PPI'}</output>
                    <p className="text-sm text-gray-500 mt-1">Calculated from the estimated resolution and the size you enter. Not a hardware measurement.</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 text-sm text-gray-600">
              <span>✓ Instant</span>
              <span>✓ Browser-reported values</span>
              <span>✓ All Devices</span>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
        <Article sections={sections} faqs={faqs} />
            <nav aria-label="Related tools" className="rounded-xl bg-white p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Related Tools</h2>
            <ul className="space-y-3">
              <li><a href="/dead-pixel-test" className="text-blue-700 font-semibold hover:underline">Dead Pixel Test</a></li>
              <li><a href="/refresh-rate-test" className="text-blue-700 font-semibold hover:underline">Refresh Rate Test</a></li>
              <li><a href="/monitor-test" className="text-blue-700 font-semibold hover:underline">Monitor Test</a></li>
            </ul>
            </nav>
          </div>
        </article>
      </div>
    </>
  )
}
