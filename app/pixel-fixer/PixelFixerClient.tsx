'use client'

import { useState, useEffect, useRef } from 'react'
import ToolPage, { primary } from '../../components/ToolPage'
import FieldControls from '../../components/FieldControls'
import { useFullscreenOverlay } from '../../hooks/useFullscreenOverlay'
import { sections, faqs } from './content'

// WCAG 2.2 SC 2.3.1: nothing here flashes. The patch changes colour only when the user asks,
// and never more than once per second (the limit is three flashes in any one second).
const COLORS = ['#ff0000', '#00ff00', '#0000ff', '#ffffff', '#000000'] as const
const NAMES = ['Red', 'Green', 'Blue', 'White', 'Black']
const MIN_GAP_MS = 1000
const SIZE = 96

export default function PixelFixerClient() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [pos, setPos] = useState({ x: 40, y: 80 })
  const [busy, setBusy] = useState(false)
  const grab = useRef<{ x: number; y: number } | null>(null)
  const last = useRef(0)
  useFullscreenOverlay(open, () => setOpen(false))

  const next = () => {
    const now = performance.now()
    if (now - last.current < MIN_GAP_MS) return
    last.current = now
    setIndex((i) => (i + 1) % COLORS.length)
    setBusy(true)
    setTimeout(() => setBusy(false), MIN_GAP_MS)
  }

  // never keep the field up in a background tab
  useEffect(() => {
    const stop = () => document.hidden && setOpen(false)
    document.addEventListener('visibilitychange', stop)
    return () => document.removeEventListener('visibilitychange', stop)
  }, [])

  const moveByKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) next(); return }
    const step = e.shiftKey ? 50 : 5
    const d = ({ ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] } as Record<string, number[]>)[e.key]
    if (!d) return
    e.preventDefault()
    setPos((p) => ({ x: p.x + d[0], y: p.y + d[1] }))
  }

  const start = () => { setIndex(0); last.current = 0; setOpen(true) }

  return (
    <>
      {open && (
        <div
          className="ft-field bg-black"
          onPointerMove={(e) => grab.current && setPos({ x: e.clientX - grab.current.x, y: e.clientY - grab.current.y })}
          onPointerUp={() => (grab.current = null)}
        >
          <div
            tabIndex={0}
            role="application"
            aria-label={`${NAMES[index]} patch. Arrow keys move it, Enter or Space changes its colour.`}
            onKeyDown={moveByKey}
            onPointerDown={(e) => {
              grab.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            className="absolute cursor-move touch-none outline-offset-4"
            style={{ left: pos.x, top: pos.y, width: SIZE, height: SIZE, background: COLORS[index] }}
          />
          <FieldControls onExit={() => setOpen(false)} hint={`${NAMES[index]} patch. Drag it over the pixel. Esc to exit`}>
            <button type="button" onClick={next} aria-disabled={busy}>Next colour</button>
          </FieldControls>
        </div>
      )}

      <ToolPage
        href="/pixel-fixer"
        title="Stuck Pixel Fix: Pixel Fixer Tool"
        accent="Pixel Fixer"
        lead="A stuck pixel fix to try in your browser: step a colour patch over the pixel, one change at a time and with no rapid flashing. It cannot repair dead pixels and there is no guarantee."
        limits={[
          'It cannot repair dead pixels, lines, cracks or backlight faults.',
          'There is no dependable success rate, and a pixel that recovers may stick again.',
          'It cannot confirm that it worked. Check again with the stuck pixel test.',
          'It does not flash. It changes colour only when you ask, at most once per second, so it is gentler than rapid-flash pixel fixers and may be less likely to work.',
          'It does not replace a warranty claim.',
        ]}
        sections={sections}
        faqs={faqs}
        cta={{ heading: 'Try Fixing Your Stuck Pixel Now', text: 'A free browser tool that steps a colour patch over a stuck pixel. It cannot repair dead pixels and there is no guarantee. No rapid flashing.', label: 'Launch Pixel Fixer Tool', onClick: start }}
        relatedHeading="Related Screen Testing Tools"
        related={[
          ['/stuck-pixel-test', 'Confirm which colors the stuck pixel shows against, before and after.'],
          ['/dead-pixel-test', 'Identify stuck and dead pixels before attempting repair.'],
          ['/monitor-test', 'Visual checks for pixels, tint, uniformity and text sharpness.'],
        ]}
      >
        <button type="button" onClick={start} className={primary}>Launch Pixel Fixer Tool</button>
        <p className="mt-4 text-sm text-brand-muted">No download, free. No rapid flashing: the patch changes colour only when you ask. Press Esc to stop.</p>
      </ToolPage>
    </>
  )
}
