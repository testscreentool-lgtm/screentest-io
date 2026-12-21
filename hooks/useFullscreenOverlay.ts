'use client'

import { useEffect, useRef } from 'react'

// Full screen for a test overlay, closed by Esc or by leaving browser full screen.
export function useFullscreenOverlay(open: boolean, close: () => void) {
  const closeRef = useRef(close)
  closeRef.current = close

  useEffect(() => {
    if (!open) return
    // some phones have no element full screen: the overlay still covers the page
    document.documentElement.requestFullscreen?.().catch(() => {})
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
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
    }
  }, [open])
}
