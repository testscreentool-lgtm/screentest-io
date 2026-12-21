'use client'

import { useState, useEffect } from 'react'
import ToolPage from '../../components/ToolPage'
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
    <ToolPage
      href="/screen-resolution"
      title="Screen Resolution Test: Check Resolution & Pixel Density"
      accent="Screen Resolution"
      lead="See the screen resolution your browser reports and calculate pixel density from your screen size."
      limits={[
        'It shows values your browser reports, which zoom and system scaling can change.',
        'It cannot read the panel’s native resolution or physical size.',
        'The pixel density is only as accurate as the screen size you type.',
        'It does not tell you which refresh rate or color depth is in use.',
      ]}
      sections={sections}
      faqs={faqs}
      relatedHeading="Related Tools"
      related={[
        ['/dead-pixel-test', 'Look for dead and stuck pixels with solid colors.'],
        ['/refresh-rate-test', 'Estimate the refresh rate your browser runs at.'],
        ['/monitor-test', 'Check text sharpness and more with full-screen patterns.'],
      ]}
    >
        <div className="min-h-[19rem] md:min-h-[12rem] rounded-2xl bg-brand-bg p-4">
          {resolution && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 text-center">
                <div className="text-4xl font-bold text-brand-blue mb-2">{resolution.width} × {resolution.height}</div>
                <div className="text-brand-muted">Estimated screen resolution (pixels)</div>
                <div className="text-sm text-brand-muted mt-1">Device pixel ratio {resolution.ratio}</div>
              </div>
              <div className="bg-white rounded-lg p-6 text-center">
                <label htmlFor="diagonal" className="block text-gray-700 font-semibold mb-2">Screen diagonal in inches</label>
                <input id="diagonal" type="number" inputMode="decimal" min="1" step="0.1" placeholder="e.g. 24" value={inches} onChange={(e) => setInches(e.target.value)} className="w-32 rounded border-2 border-gray-300 px-3 py-2 text-center" />
                <output htmlFor="diagonal" className="block text-2xl font-bold text-brand-teal mt-2">{density ? `≈ ${density} PPI` : 'Enter size for PPI'}</output>
                <p className="text-sm text-brand-muted mt-1">Calculated from the estimated resolution and the size you enter. Not a hardware measurement.</p>
              </div>
            </div>
          )}
        </div>
    </ToolPage>
  )
}
