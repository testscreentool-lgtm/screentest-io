'use client'

import { useState, useEffect, useRef } from 'react'
import Article from '../../components/Article'
import { sections, faqs } from './content'

export default function PixelFixerClient() {
  const [running, setRunning] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [pos, setPos] = useState({ x: 40, y: 80 })
  const warningRef = useRef<HTMLDialogElement>(null)
  const grab = useRef<{ x: number; y: number } | null>(null)

  const openWarning = () => {
    setAccepted(false)
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    warningRef.current?.showModal()
  }
  const start = () => {
    warningRef.current?.close()
    setRunning(true)
  }

  // never keep flashing in a background tab
  useEffect(() => {
    const stop = () => document.hidden && setRunning(false)
    document.addEventListener('visibilitychange', stop)
    return () => document.removeEventListener('visibilitychange', stop)
  }, [])

  const moveByKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 50 : 5
    const d = ({ ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] } as Record<string, number[]>)[e.key]
    if (!d) return
    e.preventDefault()
    setPos((p) => ({ x: p.x + d[0], y: p.y + d[1] }))
  }

  return (
    <>
      <dialog
        ref={warningRef}
        aria-labelledby="flash-warning-title"
        aria-describedby="flash-warning-text"
        className="m-auto w-[min(92vw,32rem)] rounded-xl p-6 text-gray-900 shadow-2xl backdrop:bg-black/80"
      >
        <h2 id="flash-warning-title" className="text-2xl font-bold mb-3">⚠️ Flashing light warning</h2>
        <p id="flash-warning-text" className="mb-3">
          This tool shows rapidly flashing colors. Flashing light can trigger seizures in people with
          photosensitive epilepsy, including people who have never had one, and can cause headaches or
          discomfort. Do not use it if you or anyone who can see the screen may be at risk. Stop at once
          if you feel unwell. This warning does not remove the risk.
        </p>
        {reducedMotion ? (
          <p className="mb-4 font-semibold">
            Your system is set to reduce motion, so the flashing is turned off and the tool cannot start.
          </p>
        ) : (
          <label className="flex items-start gap-3 mb-4">
            <input type="checkbox" className="mt-1 h-5 w-5" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
            <span>I understand the risk and want to start the flashing colors.</span>
          </label>
        )}
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" autoFocus onClick={() => warningRef.current?.close()} className="rounded-lg border-2 border-gray-300 px-5 py-3 font-semibold">
            Cancel
          </button>
          <button type="button" onClick={start} disabled={!accepted || reducedMotion} className="rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white disabled:opacity-40">
            Start flashing
          </button>
        </div>
      </dialog>

      {running && (
        <dialog
          ref={(el) => {
            if (el && !el.open) el.showModal()
          }}
          onClose={() => setRunning(false)}
          aria-label="Pixel fixer running"
          className="m-0 h-screen max-h-none w-screen max-w-none overflow-hidden border-0 bg-black p-0"
          onPointerMove={(e) => grab.current && setPos({ x: e.clientX - grab.current.x, y: e.clientY - grab.current.y })}
          onPointerUp={() => (grab.current = null)}
        >
          {/* first in the DOM so the dialog focuses it */}
          <button type="button" onClick={() => setRunning(false)} className="absolute bottom-4 right-4 z-10 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">
            Stop (Esc)
          </button>
          <p className="absolute top-4 left-1/2 w-[92vw] max-w-xl -translate-x-1/2 rounded-lg bg-white/90 px-4 py-3 text-center font-medium text-gray-800">
            Drag the flashing square over the stuck pixel, or select it and use the arrow keys. Look away while it runs. Press Esc to stop.
          </p>
          <div
            tabIndex={0}
            role="application"
            aria-label="Flashing square. Use arrow keys to move it."
            onKeyDown={moveByKey}
            onPointerDown={(e) => {
              grab.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            className="absolute h-64 w-64 cursor-move touch-none"
            style={{
              left: pos.x,
              top: pos.y,
              background: 'linear-gradient(45deg, #ff0000, #00ff00, #0000ff, #ffff00, #ff00ff, #00ffff)',
              backgroundSize: '400% 400%',
              animation: 'pixel-flash 0.1s linear infinite',
            }}
          />
          <style>{`@keyframes pixel-flash { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }`}</style>
        </dialog>
      )}

      {/* Main Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">

        {/* Tool Launch Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl p-8 shadow-xl">
            <h1 className="text-4xl font-bold mb-4">Pixel Fixer Tool</h1>
            <p className="text-xl mb-4">
              Flashing colors that may help unstick a stuck pixel. It cannot repair dead pixels and there is no guarantee.
            </p>
            <p className="mb-6 rounded-lg bg-yellow-100 p-4 font-semibold text-yellow-900">
              ⚠️ Flashing light warning: this tool may trigger seizures in people with photosensitive epilepsy.
              You will be asked to confirm before anything flashes.
            </p>
            <button type="button" onClick={openWarning} className="bg-white text-purple-700 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors shadow-lg">
              🔧 Launch Pixel Fixer Tool
            </button>
            <p className="mt-4 text-sm">No download • Free • Press Esc to stop</p>
          </div>
        </section>

        <Article sections={sections} faqs={faqs} />

        {/* CTA Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Try Fixing Your Stuck Pixel Now</h2>
            <p className="text-lg mb-6">
              A free browser tool that may help a stuck pixel. It cannot repair dead pixels and there is no guarantee. Contains flashing light.
            </p>
            <button 
              onClick={openWarning}
              className="bg-white text-blue-600 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-colors"
            >
              Launch Pixel Fixer Tool →
            </button>
            <p className="mt-4 text-sm opacity-90">
              No download • Free • Contains flashing light
            </p>
          </div>
        </section>

        {/* Related Tools */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Related Screen Testing Tools</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Dead Pixel Test</h3>
              <p className="text-gray-600 mb-4">
                Identify stuck and dead pixels before attempting repair. Uses solid color backgrounds to make defects visible.
              </p>
              <a href="/dead-pixel-test" className="text-blue-600 hover:text-blue-800 font-medium">
                Test Your Screen →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Monitor Test</h3>
              <p className="text-gray-600 mb-4">
                Visual checks for pixels, tint, uniformity, text sharpness and more.
              </p>
              <a href="/monitor-test" className="text-blue-600 hover:text-blue-800 font-medium">
                Full Monitor Test →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Black Screen Test</h3>
              <p className="text-gray-600 mb-4">
                Pure black fullscreen to identify bright stuck pixels, test OLED black levels, and check for light bleed.
              </p>
              <a href="/black-screen-test" className="text-blue-600 hover:text-blue-800 font-medium">
                Black Screen Test →
              </a>
            </div>
          </div>
        </section>

      </article>

    </>
  )
}
