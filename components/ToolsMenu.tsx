'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { families, familyMeta, tools, ToolIcon, Mark } from './tools'

export default function ToolsMenu() {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const close = () => setOpen(false)

  useEffect(close, [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { close(); button.current?.focus() } }
    const onDown = (e: PointerEvent) => { if (!nav.current?.contains(e.target as Node)) close() }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [open])

  return (
    <header className="top st">
      <nav ref={nav} aria-label="Main">
        <div className="wrap bar">
          <Link href="/" className="brand" aria-label="ScreenTest home"><Mark id="mark-header" /><span className="wm">Screen<em className="gb">Test</em></span></Link>
          <div className="mainlinks">
            {families.map((f) => <Link key={f} href={`/#${f.toLowerCase()}`}>{f}</Link>)}
            <Link href="/guides">Guides</Link>
          </div>
          <button ref={button} type="button" className="tools-btn" aria-expanded={open} aria-controls="all-tools" onClick={() => setOpen(!open)}>All tools</button>
        </div>
        {/* kept in the HTML when closed so every tool link is crawlable */}
        <div id="all-tools" hidden={!open} className="allt">
          <div className="wrap cols">
            {families.map((f) => (
              <div key={f}>
                <p className={`sf ${familyMeta[f].tone}`}>{f === 'Pixels' ? 'Pixel' : f} tests</p>
                <ul style={{ listStyle: 'none' }}>
                  {tools.filter((t) => t.family === f).map((t) => (
                    <li key={t.href}>
                      <Link href={t.href} className="it" onClick={close} aria-current={pathname === t.href ? 'page' : undefined}><ToolIcon href={t.href} className="text-brand-blue" />{t.short}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="wrap more">{['Guides', 'About', 'Contact'].map((p) => <Link key={p} href={`/${p.toLowerCase()}`} onClick={close}>{p}</Link>)}</div>
        </div>
      </nav>
    </header>
  )
}
