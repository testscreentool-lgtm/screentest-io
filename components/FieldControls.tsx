'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Controls for a full-screen test field. The field itself stays clear: the bar is invisible
 * until a pointer moves, a key is pressed, the screen is touched or focus lands on it, then hides again after 2.8 s.
 * Esc always exits (handled by useFullscreenOverlay). Anything given as children (sliders, color pickers) hides with it.
 */
export default function FieldControls({ onExit, hint = 'Press Esc to exit', children, tapToggle }: {
  onExit: () => void
  hint?: string
  children?: React.ReactNode
  /** Tools where a tap on the field exits can offer "Tap to exit: on/off". */
  tapToggle?: { value: boolean; set: (v: boolean) => void }
}) {
  const [on, setOn] = useState(true)
  const bar = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    const field = bar.current?.closest<HTMLElement>('.ft-field')
    const hide = () => {
      const b = bar.current
      if (b && (b.matches(':hover') || b.querySelector(':focus-visible'))) { timer.current = setTimeout(hide, 1500); return }
      setOn(false); field?.classList.add('idle')
    }
    const show = (ms = 2800) => { setOn(true); field?.classList.remove('idle'); clearTimeout(timer.current); timer.current = setTimeout(hide, ms) }
    const onKey = () => show(4000)
    show(3500)
    document.addEventListener('pointermove', onKey as EventListener)
    document.addEventListener('pointerdown', onKey as EventListener)
    document.addEventListener('keydown', onKey)
    return () => { clearTimeout(timer.current); document.removeEventListener('pointermove', onKey as EventListener); document.removeEventListener('pointerdown', onKey as EventListener); document.removeEventListener('keydown', onKey) }
  }, [])

  return (
    <div ref={bar} className={`fctl ${on ? 'on' : ''}`} role="group" aria-label="Test controls" onClick={(e) => e.stopPropagation()}>
      <span className="hint">{hint}</span>
      {children}
      {tapToggle && (
        <button type="button" className="tg" aria-pressed={tapToggle.value} onClick={() => tapToggle.set(!tapToggle.value)}>Tap to exit: {tapToggle.value ? 'on' : 'off'}</button>
      )}
      <button type="button" className="ex" onClick={onExit}>Exit</button>
    </div>
  )
}
