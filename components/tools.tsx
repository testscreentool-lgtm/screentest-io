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
  { name: 'Pixel Fixer', short: 'Pixel Fixer', href: '/pixel-fixer', family: 'Pixels', description: 'Step a colour patch over a stuck pixel to try to revive it. No rapid flashing.' },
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

// brand mark: dark rounded square with red, green and blue pixel strips (same drawing as public/favicon.svg)
export function Mark({ id, size = 36 }: { id: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1c2540" /><stop offset="1" stopColor="#121826" /></linearGradient></defs>
      <rect width="36" height="36" rx="9" fill={`url(#${id})`} />
      <rect x="7" y="8" width="5.4" height="17" rx="1.2" fill="#ff4d3d" />
      <rect x="15.3" y="8" width="5.4" height="17" rx="1.2" fill="#2ee27a" />
      <rect x="23.6" y="8" width="5.4" height="17" rx="1.2" fill="#3d6bff" />
      <rect x="7" y="28" width="22" height="2" rx="1" fill="#7cebdf" />
    </svg>
  )
}

export const familyMeta: Record<Family, { num: string; blurb: string; tone: 'blue' | 'rasp' | 'teal' | 'gold'; grad: 'gb' | 'gr' | 'gt' | 'gg' }> = {
  Light: { num: '01', blurb: 'What the panel and backlight do on flat color.', tone: 'blue', grad: 'gb' },
  Pixels: { num: '02', blurb: 'Single dots that are wrong: dead, stuck or dust.', tone: 'rasp', grad: 'gr' },
  Motion: { num: '03', blurb: 'How the screen handles change over time.', tone: 'teal', grad: 'gt' },
  Setup: { num: '04', blurb: 'What your screen is and how it is set up.', tone: 'gold', grad: 'gg' },
}

// each tool's glyph is a miniature of the pattern it puts on screen
const seq = (n: number, f: (i: number) => React.ReactNode) => Array.from({ length: n }, (_, i) => f(i))
const grid = (bg: string, line: string) => (<><rect width="112" height="70" fill={bg} />{seq(13, (i) => <rect key={'v' + i} x={i * 9} width="1" height="70" fill={line} />)}{seq(8, (i) => <rect key={'h' + i} y={i * 10} width="112" height="1" fill={line} />)}</>)
const RGB6 = ['#f00', '#0f0', '#00f', '#ff0', '#f0f', '#0ff']
const art: Record<string, () => React.ReactNode> = {
  '/white-screen': () => <rect width="112" height="70" fill="#fff" />,
  '/black-screen': () => <rect width="112" height="70" />,
  '/brightness-test': () => seq(5, (i) => <rect key={i} x={i * 22.4} width="23" height="70" fill={`hsl(0 0% ${i * 25}%)`} />),
  '/contrast-test': () => seq(8, (i) => seq(5, (j) => <rect key={i + '-' + j} x={i * 14} y={j * 14} width="14" height="14" fill={(i + j) % 2 ? '#000' : '#fff'} />)),
  '/color-test': () => ['#f00', '#0f0', '#00f', '#0ff', '#f0f', '#ff0'].map((c, i) => <rect key={c} x={i * 18.7} width="19" height="70" fill={c} />),
  '/dead-pixel-test': () => <>{grid('#fff', '#d5d5d5')}<rect x="63" y="30" width="9" height="10" /></>,
  '/stuck-pixel-test': () => <>{grid('#000', '#26262a')}<rect x="45" y="30" width="9" height="10" fill="#ff1f16" /></>,
  '/pixel-fixer': () => seq(16, (i) => seq(10, (j) => <rect key={i + '-' + j} x={i * 7} y={j * 7} width="7" height="7" fill={RGB6[(i * 5 + j * 3 + i * j) % 6]} />)),
  '/refresh-rate-test': () => <><rect width="112" height="70" fill="#fff" />{seq(7, (i) => <rect key={'a' + i} x={8 + i * 15} y="14" width="3" height="17" fill="#0d0e10" />)}{seq(16, (i) => <rect key={'b' + i} x={8 + i * 6.3} y="40" width="3" height="17" fill="#00703a" />)}</>,
  '/response-time-test': () => <><rect width="112" height="70" fill="#c9c9c7" />{[0.12, 0.25, 0.45, 1].map((o, i) => <rect key={i} x={18 + i * 17} y="23" width="24" height="24" opacity={o} />)}</>,
  '/screen-resolution': () => <><rect width="112" height="70" fill="#fff" />{[[100, 58, '#0d0e10'], [74, 43, '#1740d6'], [50, 29, '#c81e17']].map(([w, h, c]) => <rect key={String(w)} x="6" y={64 - (h as number)} width={w as number} height={h as number} fill="none" stroke={c as string} strokeWidth="2" />)}</>,
  '/monitor-test': () => <>{grid('#8a8a8a', '#fff')}<circle cx="56" cy="35" r="27" fill="none" stroke="#000" strokeWidth="2" />{['#f00', '#0f0', '#00f'].map((c, i) => <rect key={c} x={38 + i * 12} y="28" width="12" height="14" fill={c} />)}</>,
  '/burn-in-prevention': () => <><rect width="112" height="70" /><path d="M14 52C36 8 60 66 92 20" fill="none" stroke="#666" strokeDasharray="3 4" /><rect x="86" y="12" width="14" height="14" fill="#0ff" /></>,
}
export function Glyph({ href, className = '' }: { href: string; className?: string }) {
  return <svg className={`glyph ${className}`} viewBox="0 0 112 70" aria-hidden="true">{art[href]?.()}</svg>
}

// default hero illustration: the tool's own pattern shown on a monitor
export function ToolSpecimen({ href, label }: { href: string; label: string }) {
  return (
    <svg viewBox="0 0 520 330" role="img" aria-label={`Illustration: the ${label} pattern on a monitor`}>
      <rect x="40" y="14" width="440" height="270" rx="14" fill="#121826" />
      <svg x="52" y="26" width="416" height="246" viewBox="0 0 112 70" preserveAspectRatio="xMidYMid slice">{art[href]?.()}</svg>
      <rect x="230" y="288" width="60" height="14" fill="#121826" /><rect x="190" y="302" width="140" height="10" rx="5" fill="#121826" />
    </svg>
  )
}
