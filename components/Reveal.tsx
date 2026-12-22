'use client'

import { useEffect, useRef } from 'react'

// Fades content up as it scrolls into view. The server HTML is fully visible; only
// elements that start below the fold are hidden after mount, so crawlers and no-JS readers see everything.
export default function Reveal({ children, className = '', as: Tag = 'div', ...rest }: { children: React.ReactNode; className?: string; as?: 'div' | 'section' | 'header' } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || el.getBoundingClientRect().top < innerHeight || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('pre')
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const T = Tag as React.ElementType
  return <T ref={ref} className={`reveal ${className}`} {...rest}>{children}</T>
}
