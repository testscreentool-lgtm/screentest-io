'use client'

import { useEffect, useRef } from 'react'

// Sticky in-page menu; a marker glides to the section being read (MANZEVO PageMenu pattern).
export default function PageMenu({ items }: { items: { id: string; label: string }[] }) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let f = 0
    const read = () => {
      f = 0
      const r = root.current; if (!r) return
      const links = Array.from(r.querySelectorAll<HTMLAnchorElement>('a')), mk = r.querySelector<HTMLElement>('.marker')!
      let a: HTMLAnchorElement | null = null
      links.forEach((l) => { const t = document.getElementById(l.hash.slice(1)); if (t && t.getBoundingClientRect().top <= 190) a = l })
      links.forEach((l) => l.setAttribute('aria-current', String(l === a)))
      const cur = a as HTMLAnchorElement | null
      if (!cur) { mk.style.opacity = '0'; return }
      const b = r.querySelector('.wrap')!.getBoundingClientRect(), p = cur.getBoundingClientRect()
      mk.style.width = p.width + 'px'; mk.style.transform = `translateX(${p.left - b.left}px)`; mk.style.opacity = '1'
      if (p.left < 0 || p.right > innerWidth) r.querySelector('ul')!.scrollLeft += p.left - 24
    }
    const on = () => { f ||= requestAnimationFrame(read) }
    read(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(f) }
  }, [])
  return (
    <div className="pmenu" ref={root}>
      <div className="wrap">
        <nav aria-label="Test families"><ul>{items.map((i) => <li key={i.id}><a href={`#${i.id}`}>{i.label}</a></li>)}</ul></nav>
        <span className="marker" aria-hidden="true" />
      </div>
    </div>
  )
}
