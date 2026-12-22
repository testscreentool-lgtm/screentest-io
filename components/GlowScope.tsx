'use client'

// Cursor-following glow on every .glow card inside (tilt only for a mouse, and not with reduced motion).
export default function GlowScope({ as: Tag = 'div', className, children }: { as?: 'div' | 'ul'; className?: string; children: React.ReactNode }) {
  const T = Tag as React.ElementType
  return (
    <T
      className={className}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        const c = (e.target as HTMLElement).closest<HTMLElement>('.glow')
        if (!c) return
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
        c.style.setProperty('--gx', x * 100 + '%'); c.style.setProperty('--gy', y * 100 + '%')
        if (e.pointerType === 'mouse' && !matchMedia('(prefers-reduced-motion: reduce)').matches) { c.style.setProperty('--rx', (0.5 - y) * 6 + 'deg'); c.style.setProperty('--ry', (x - 0.5) * 6 + 'deg') }
      }}
      onPointerOut={(e: React.PointerEvent<HTMLElement>) => { const c = (e.target as HTMLElement).closest<HTMLElement>('.glow'); if (c) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') } }}
    >
      {children}
    </T>
  )
}
