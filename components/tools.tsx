// One list of tools for the header, footer and homepage.
export type Family = 'Light' | 'Pixels' | 'Motion' | 'Setup'
export const families: Family[] = ['Light', 'Pixels', 'Motion', 'Setup']
export const familyInk: Record<Family, string> = { Light: 'text-brand-blue', Pixels: 'text-brand-rasp', Motion: 'text-brand-teal', Setup: 'text-brand-blue' }

export const tools: { name: string; short: string; href: string; family: Family; description: string }[] = [
  { name: 'White Screen Test', short: 'White Screen', href: '/white-screen', family: 'Light', description: 'Detect dark dead pixels and brightness uniformity issues.' },
  { name: 'Black Screen Test', short: 'Black Screen', href: '/black-screen', family: 'Light', description: 'Find bright stuck pixels and backlight bleeding.' },
  { name: 'Brightness Test', short: 'Brightness Test', href: '/brightness-test', family: 'Light', description: 'Test brightness uniformity and backlight consistency.' },
  { name: 'Contrast Test', short: 'Contrast Test', href: '/contrast-test', family: 'Light', description: 'Check black levels and gray steps by eye.' },
  { name: 'Color Test', short: 'Color Test', href: '/color-test', family: 'Light', description: 'Check RGB colors for tint and patches by eye.' },
  { name: 'Dead Pixel Test', short: 'Dead Pixel Test', href: '/dead-pixel-test', family: 'Pixels', description: 'Cycle solid colors to spot dead and stuck pixels.' },
  { name: 'Stuck Pixel Test', short: 'Stuck Pixel Test', href: '/stuck-pixel-test', family: 'Pixels', description: 'Step through solid colors to find pixels stuck on one color.' },
  { name: 'Pixel Fixer', short: 'Pixel Fixer', href: '/pixel-fixer', family: 'Pixels', description: 'Attempt to revive stuck pixels with rapid color flashing.' },
  { name: 'Refresh Rate Test', short: 'Refresh Rate Test', href: '/refresh-rate-test', family: 'Motion', description: 'Estimate the refresh rate your browser runs at.' },
  { name: 'Response Time Test', short: 'Response Time Test', href: '/response-time-test', family: 'Motion', description: 'Look for ghosting and motion blur.' },
  { name: 'Screen Resolution', short: 'Screen Resolution', href: '/screen-resolution', family: 'Setup', description: 'See your resolution and calculate pixel density.' },
  { name: 'Monitor Test', short: 'Monitor Test', href: '/monitor-test', family: 'Setup', description: 'Complete monitor diagnostics with test patterns.' },
  { name: 'Burn-in Prevention', short: 'Burn-in Prevention', href: '/burn-in-prevention', family: 'Setup', description: 'Moving pattern for idle OLED screens. No guarantee against burn-in.' },
]

const icons: Record<string, React.ReactNode> = {
  '/white-screen': <rect x="3" y="5" width="18" height="14" rx="2" />,
  '/black-screen': <rect x="3" y="5" width="18" height="14" rx="2" fill="currentColor" />,
  '/brightness-test': <><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>,
  '/contrast-test': <><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></>,
  '/color-test': <><circle cx="9" cy="10" r="6" /><circle cx="15" cy="10" r="6" /><circle cx="12" cy="15" r="6" /></>,
  '/dead-pixel-test': <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M11 11h2v2h-2z" fill="currentColor" /><path d="M8 12h.01M16 12h.01M12 8h.01M12 16h.01" /></>,
  '/stuck-pixel-test': <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 9h6v6H9z" fill="currentColor" /></>,
  '/pixel-fixer': <path d="M13 3 5 14h6l-1 7 9-12h-6z" />,
  '/refresh-rate-test': <path d="M3 17h3V7h4v10h4V7h4v10h3" />,
  '/response-time-test': <><path d="M3 8h6M2 12h5M3 16h6" /><rect x="12" y="7" width="9" height="10" rx="2" fill="currentColor" /></>,
  '/screen-resolution': <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M8 16l8-8" />,
  '/monitor-test': <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4M7 11l3 3 6-6" /></>,
  '/burn-in-prevention': <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="M9 12h6" /></>,
}

export function ToolIcon({ href, className = '' }: { href: string; className?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[href]}
    </svg>
  )
}

// brand mark: ring, three color bars, gray ramp (same drawing as public/favicon.svg)
export function Mark({ id }: { id: string }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <clipPath id={id}><circle cx="16" cy="16" r="13" /></clipPath>
      <g clipPath={`url(#${id})`}>
        {['#2446d8', '#12a5a0', '#e0527a'].map((c, i) => <rect key={c} x={3 + i * 8.67} y="3" width="8.7" height="18" fill={c} />)}
        {['#121826', '#4a5266', '#8b93a7', '#c6ccd8'].map((c, i) => <rect key={c} x={3 + i * 6.5} y="21" width="6.6" height="8" fill={c} />)}
      </g>
      <circle cx="16" cy="16" r="14" fill="none" stroke="#121826" strokeWidth="2" />
    </svg>
  )
}
