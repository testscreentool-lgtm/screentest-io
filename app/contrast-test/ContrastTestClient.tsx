'use client'

import { useState } from 'react'
import FieldControls from '../../components/FieldControls'
import ToolPage, { primary } from '../../components/ToolPage'
import { sections, faqs } from './content'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'

type TestPattern = 'black-white' | 'gray-scale' | 'checkerboard' | 'gradient' | 'gamma'

export default function ContrastTestClient() {
  const [testPattern, setTestPattern] = useState<TestPattern>('black-white')
  const [showFullscreen, setShowFullscreen] = useState(false)
  const [tap, setTap] = useState(true)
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
          <div className="grid h-full w-full" style={{ gridTemplateColumns: 'repeat(16, 1fr)' }}>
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

  const start = () => setShowFullscreen(true)

  return (
    <>
      {showFullscreen && (
        <div className="ft-field cursor-pointer" onClick={() => tap && setShowFullscreen(false)}>
          {renderPattern()}
          <FieldControls onExit={() => setShowFullscreen(false)} hint="Press Esc, or tap, to exit" tapToggle={{ value: tap, set: setTap }} />
        </div>
      )}

      <ToolPage
        href="/contrast-test"
        title="Contrast Test"
        accent="Contrast"
        lead="Check black levels, gray steps and gamma by eye. These patterns do not measure contrast ratio."
        limits={[
          'It does not measure contrast ratio. That needs a light meter.',
          'Browser color management and screen scaling can change how the patterns look.',
          'The gamma pattern is a rough guide: scaling can blur its one-pixel stripes.',
          'It cannot tell you which monitor setting is factory correct.',
        ]}
        sections={sections}
        faqs={faqs}
        cta={{ heading: 'Test Your Monitor Contrast', text: 'Look at black levels, gray steps and gamma on your own screen.', label: 'Run Contrast Test', onClick: start }}
        relatedHeading="Related Display Tests"
        related={[
          ['/brightness-test', 'Check brightness uniformity and learn what nits and DisplayHDR mean.'],
          ['/black-screen', 'Look for backlight bleed and compare black levels.'],
          ['/monitor-test', 'Eight full-screen patterns for a visual monitor check.'],
        ]}
      >
        <p className="mb-2 font-semibold">Select a test pattern</p>
        <div className="mb-4 grid grid-cols-2 gap-2 md:grid-cols-3">
          {(Object.keys(patterns) as TestPattern[]).map((p) => (
            <button key={p} type="button" aria-pressed={testPattern === p} onClick={() => setTestPattern(p)} className={`rounded-[10px] border p-3 text-left ${testPattern === p ? 'border-brand-blue bg-brand-tint' : 'border-brand-line bg-white hover:border-brand-blue'}`}>
              <span className="block font-semibold">{patterns[p].name}</span>
              <span className="block text-sm text-brand-muted">{patterns[p].desc}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={start} className={primary}>Show pattern in full screen</button>
        <p className="mb-2 mt-5 font-semibold">Testing tips</p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-brand-muted">
          <li>Use a dark room to judge black levels</li>
          <li>IPS blacks often look grayish in a dark room; VA blacks are usually deeper</li>
          <li>OLED pixels switch off to show black</li>
          <li>Compare native contrast figures, not “dynamic contrast”</li>
        </ul>
      </ToolPage>
    </>
  )
}
