'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import FieldControls from './FieldControls'
import { useFullscreenOverlay } from '../hooks/useFullscreenOverlay'

const P: [string, string][] = [['Chart', 'linear-gradient(90deg,#ff0,#0ff,#0f0,#f0f,#f00,#00f)'], ['White', '#fff'], ['Black', '#000'], ['Red', '#f00'], ['Green', '#0f0'], ['Blue', '#00f'], ['Gray', '#808080'], ['Ramp', 'linear-gradient(90deg,#000,#fff)']]
const SOLID: Record<string, string> = { White: '#fff', Black: '#000', Red: '#f00', Green: '#0f0', Blue: '#00f', Gray: '#808080' }

function paint(cv: HTMLCanvasElement | null, name: string) {
  if (!cv) return
  const k = devicePixelRatio || 1, w = (cv.width = Math.round(cv.clientWidth * k)), h = (cv.height = Math.round(cv.clientHeight * k)), c = cv.getContext('2d')!
  const fill = (s: string | CanvasGradient, x = 0, y = 0, a = w, b = h) => { c.fillStyle = s; c.fillRect(x, y, a, b) }
  if (name === 'Ramp') { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#000'); g.addColorStop(1, '#fff'); return fill(g) }
  if (name !== 'Chart') return fill(SOLID[name])
  fill('#7c7c7c')
  const u = Math.min(w, h) / 12
  c.strokeStyle = '#fff'; c.lineWidth = k
  for (let x = (w / 2) % u; x < w; x += u) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke() }
  for (let y = (h / 2) % u; y < h; y += u) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke() }
  const bw = Math.min(w * 0.72, u * 14), bx = (w - bw) / 2
  ;['#fff', '#ff0', '#0ff', '#0f0', '#f0f', '#f00', '#00f', '#000'].forEach((s, i) => fill(s, bx + (i * bw) / 8, h / 2 - u * 2.6, bw / 8 + 1, u * 3.4))
  for (let i = 0; i < 11; i++) fill(`hsl(0 0% ${i * 10}%)`, bx + (i * bw) / 11, h / 2 + u * 0.8, bw / 11 + 1, u * 1.2)
  ;[1, 2, 3].forEach((s, i) => { const x = bx + (i * bw) / 3 + bw / 12, y = h / 2 + u * 2.6; fill('#fff', x, y, bw / 6, u * 1.2); c.fillStyle = '#000'; for (let q = 0; q < bw / 6; q += s * 2 * k) c.fillRect(x + q, y, s * k, u * 1.2) })
  c.lineWidth = 2 * k; c.beginPath(); c.arc(w / 2, h / 2, h * 0.47, 0, 7); c.stroke()
  for (const [x, y] of [[0, 0], [w - u, 0], [0, h - u], [w - u, h - u]]) { fill('#000', x, y, u, u); fill('#fff', x + u * 0.3, y + u * 0.3, u * 0.4, u * 0.4) }
}

// Hero: headline, calls to action and the interactive test chart. The full-screen field is a plain pattern with auto-hiding controls.
export default function HeroInteractive() {
  const [cur, setCur] = useState(0)
  const [open, setOpen] = useState(false)
  const last = useRef(0)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)
  const stage = useRef<HTMLCanvasElement>(null), field = useRef<HTMLCanvasElement>(null)
  const set = useCallback((i: number) => setCur((i + P.length) % P.length), [])
  useFullscreenOverlay(open, () => setOpen(false))

  useEffect(() => { const d = devicePixelRatio || 1; setSize({ w: Math.round(screen.width * d), h: Math.round(screen.height * d) }) }, [])
  useEffect(() => {
    const go = () => { paint(stage.current, P[cur][0]); paint(field.current, P[cur][0]) }
    go(); addEventListener('resize', go); document.fonts?.ready.then(go)
    return () => removeEventListener('resize', go)
  }, [cur, open])
  useEffect(() => {
    if (!open) return
    // WCAG 2.3.1: at most 3 changes a second, and held keys do not repeat
    const k = (e: KeyboardEvent) => { if (e.repeat || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return; const t = Date.now(); if (t - last.current < 340) return; last.current = t; set(cur + (e.key === 'ArrowRight' ? 1 : -1)) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [open, cur, set])

  return (
    <div className="wrap hgrid">
      <div className="copy">
        <p className="eyebrow rise" style={{ '--d': 0 } as React.CSSProperties}><i className="pulse" aria-hidden="true" />13 free display tools</p>
        <h1 className="rise" style={{ '--d': 1 } as React.CSSProperties}><span>Free <em className="gb">screen test</em></span> <span>for <em className="gt">your display</em></span></h1>
        <p className="lead rise" style={{ '--d': 2 } as React.CSSProperties}>Free online display test for monitors, laptops, phones and TVs: check your screen for dead pixels, tint and other defects.</p>
        <div className="actions rise" style={{ '--d': 3 } as React.CSSProperties}>
          <button className="btn solid" type="button" onClick={() => setOpen(true)}>Fill my screen<span className="sheen" aria-hidden="true" /></button>
          <Link className="btn" href="/monitor-test">Run the monitor test</Link>
        </div>
        <p className="note rise" style={{ '--d': 4 } as React.CSSProperties}>No download. No account. Press Esc to come back.</p>
      </div>
      <div className="stagewrap rise" style={{ '--d': 2 } as React.CSSProperties}>
        <div className="glass stage">
          <div className="chrome" aria-hidden="true"><i /><i /><i /><span>{P[cur][0]}</span></div>
          <div className="frame" style={size ? ({ '--ar': `${size.w}/${size.h}` } as React.CSSProperties) : undefined}>
            <canvas ref={stage} role="img" aria-label="Preview of the selected test pattern, drawn in the shape of your screen" />
            {size && <span className="dimh">Reported: {size.w} × {size.h} px</span>}
          </div>
          <div className="keys" role="group" aria-label="Test pattern">
            {P.map(([n, css], i) => <button key={n} type="button" aria-pressed={i === cur} onClick={() => set(i)}><i style={{ background: css }} />{n}</button>)}
          </div>
        </div>
        <p className="note c">The frame takes the shape of the screen size your browser reports.</p>
      </div>
      {open && (
        <div className="ft-field" style={{ background: '#000' }}>
          <canvas ref={field} style={{ display: 'block', width: '100%', height: '100%' }} />
          <FieldControls onExit={() => setOpen(false)} hint={`${P[cur][0]} · ← → change pattern · Esc to exit`} />
        </div>
      )}
    </div>
  )
}
