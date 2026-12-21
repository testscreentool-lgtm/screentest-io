'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { families, familyInk, tools, ToolIcon, Mark } from './tools'

const link = 'rounded-md py-2 text-brand-muted hover:text-brand-ink'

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
    <nav ref={nav} aria-label="Main" className="sticky top-0 z-40 border-b border-brand-line bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4">
        <Link href="/" className="mr-auto flex items-center gap-2.5 text-xl font-extrabold text-brand-ink">
          <Mark id="mark-header" />
          ScreenTest
        </Link>
        {families.map((f) => <Link key={f} href={`/#${f.toLowerCase()}`} className={`hidden lg:block ${link}`}>{f}</Link>)}
        <Link href="/guides" className={`hidden sm:block ${link}`}>Guides</Link>
        <button ref={button} type="button" aria-expanded={open} aria-controls="all-tools" onClick={() => setOpen(!open)}
          className="min-h-[44px] rounded-[10px] border border-brand-line bg-white px-4 font-semibold text-brand-ink hover:bg-brand-bg">
          All tools
        </button>
      </div>
      {/* kept in the HTML when closed so every tool link is crawlable */}
      <div id="all-tools" hidden={!open} className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-brand-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {families.map((f) => (
            <div key={f}>
              <p className={`mb-2 font-bold ${familyInk[f]}`}>{f}</p>
              <ul>
                {tools.filter((t) => t.family === f).map((t) => (
                  <li key={t.href}>
                    <Link href={t.href} onClick={close} aria-current={pathname === t.href ? 'page' : undefined}
                      className="flex min-h-[44px] items-center gap-3 rounded-[10px] px-2 text-brand-ink hover:bg-brand-bg aria-[current=page]:bg-brand-tint">
                      <ToolIcon href={t.href} className="text-brand-blue" />
                      {t.short}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap gap-6 border-t border-brand-line px-4 py-4">
          {['Guides', 'About', 'Contact'].map((p) => <Link key={p} href={`/${p.toLowerCase()}`} onClick={close} className={link}>{p}</Link>)}
        </div>
      </div>
    </nav>
  )
}
