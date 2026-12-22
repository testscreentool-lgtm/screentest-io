'use client'

import { useEffect, useRef } from 'react'

// Full screen for a test overlay, closed by Esc or by leaving browser full screen.
export function useFullscreenOverlay(open: boolean, close: () => void) {
  const closeRef = useRef(close)
  closeRef.current = close

  // noted during render: some tools unmount the launch button as soon as the overlay opens
  const openerRef = useRef<{ el: HTMLElement; index: number } | null>(null)
  if (open && !openerRef.current && typeof document !== 'undefined') {
    const el = document.activeElement as HTMLElement
    openerRef.current = { el, index: Array.from(document.querySelectorAll('button')).indexOf(el as HTMLButtonElement) }
  }

  useEffect(() => {
    if (!open) return
    // some phones have no element full screen: the overlay still covers the page
    document.documentElement.requestFullscreen?.().catch(() => {})
    document.body.style.overflow = 'hidden'
    // keyboard focus moves into the overlay, stays there, and returns to the opener on close
    const overlay = document.querySelector<HTMLElement>('.ft-field')
    if (overlay) {
      // dialog semantics for every full-screen field (a name taken from the page heading if none is set)
      if (!overlay.getAttribute('role')) overlay.setAttribute('role', 'dialog')
      overlay.setAttribute('aria-modal', 'true')
      if (!overlay.getAttribute('aria-label')) overlay.setAttribute('aria-label', `${document.querySelector('h1')?.textContent ?? 'Display test'} (full screen)`)
      overlay.tabIndex = -1
      overlay.focus({ preventScroll: true })
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
      if (e.key !== 'Tab' || !overlay) return
      e.preventDefault()
      const items = Array.from(overlay.querySelectorAll<HTMLElement>('button, a[href], input, select, [tabindex="0"]'))
      if (!items.length) return
      const i = items.indexOf(document.activeElement as HTMLElement)
      items[i < 0 ? (e.shiftKey ? items.length - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + items.length) % items.length].focus()
    }
    const onChange = () => {
      if (!document.fullscreenElement) closeRef.current()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('fullscreenchange', onChange)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('fullscreenchange', onChange)
      document.body.style.overflow = ''
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
      const opener = openerRef.current
      openerRef.current = null
      if (opener) (opener.el.isConnected ? opener.el : document.querySelectorAll('button')[opener.index])?.focus()
    }
  }, [open])
}
