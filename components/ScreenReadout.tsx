'use client'

import { useEffect, useState } from 'react'

// The screen size the browser reports (a report, not a measurement).
export default function ScreenReadout() {
  const [v, setV] = useState('—')
  useEffect(() => { const d = devicePixelRatio || 1; setV(`${Math.round(screen.width * d)}×${Math.round(screen.height * d)}`) }, [])
  return <b className="px">{v}</b>
}
