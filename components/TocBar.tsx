'use client'

import { useEffect, useRef } from 'react'

// Slim "On this page" bar: highlights the section being read and steps aside while scrolling down on phones.
export default function TocBar({ items }: { items: { id: string; label: string }[] }) {
  const bar = useRef<HTMLElement>(null)
  useEffect(() => {
    let ly = scrollY, f = 0
    const read = () => {
      f = 0
      let a: string | null = null
      for (const { id } of items) { const t = document.getElementById(id); if (t && t.getBoundingClientRect().top <= 170) a = id }
      bar.current?.querySelectorAll('a').forEach((l) => { const on = l.getAttribute('href') === `#${a}`; l.setAttribute('aria-current', String(on)); if (on) bar.current!.querySelector('ul')!.scrollLeft = (l as HTMLElement).offsetLeft - 24 })
      const y = scrollY
      bar.current?.classList.toggle('away', y > ly && y > 400 && innerWidth <= 760); ly = y
    }
    const on = () => { f ||= requestAnimationFrame(read) }
    read(); addEventListener('scroll', on, { passive: true })
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(f) }
  }, [items])
  return (
    <nav ref={bar} className="toc" aria-label="On this page">
      <ul>{items.map((t) => <li key={t.id}><a href={`#${t.id}`} title={t.label}>{t.label}</a></li>)}</ul>
    </nav>
  )
}
