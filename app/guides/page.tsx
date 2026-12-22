import Link from 'next/link'
import { pageMeta } from '../../components/pageMeta'
import { ToolIcon, tools } from '../../components/tools'

export const metadata = pageMeta('/guides', "Display Testing Guides & Articles", "Short guides to dead pixels, color, refresh rate and OLED burn-in, each linked to the matching free tool. Use them to read your test results.")

export default function GuidesPage() {
  // each guide is the matching tool page
  const guides = [
    {
      title: 'Dead Pixels: Complete Testing Guide',
      href: '/dead-pixel-test',
      description: 'How to test for dead pixels, what to gather for a warranty claim, and whether they can be fixed.',
      category: 'Troubleshooting'
    },
    {
      title: 'Stuck Pixel Detection & Repair',
      href: '/stuck-pixel-test',
      description: 'Find stuck pixels, learn how they differ from dead pixels, and what you can try.',
      category: 'Troubleshooting'
    },
    {
      title: 'Monitor Color Check by Eye',
      href: '/color-test',
      description: 'Check full-screen colors by eye for tint and patches, and learn what needs a colorimeter.',
      category: 'Color'
    },
    {
      title: 'Complete Monitor Testing Suite',
      href: '/monitor-test',
      description: 'Eight visual tests in one tool: pixel colors, backlight bleed, gradients, text clarity and grid.',
      category: 'Testing'
    },
    {
      title: 'Refresh Rate: Are You Really at 144Hz?',
      href: '/refresh-rate-test',
      description: 'Check whether your 144Hz or 240Hz monitor is actually running at 60Hz.',
      category: 'Gaming'
    },
    {
      title: 'OLED Burn-in Prevention Guide',
      href: '/burn-in-prevention',
      description: 'Settings that may lower OLED burn-in risk, plus a free moving pattern. No guarantee of protection.',
      category: 'Protection'
    },
  ]

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
      <h1 className="mb-3 text-3xl font-extrabold sm:text-[38px]">Display Testing <em className="gt">Guides</em></h1>
      <p className="mb-8 text-brand-muted">Practical help with monitor testing and choosing display settings.</p>
      <ul className="border-t border-brand-line">
        {guides.map((g) => (
          <li key={g.href} className="border-b border-brand-line">
            <Link href={g.href} className="flex items-start gap-3 py-5 hover:bg-white">
              <ToolIcon href={g.href} className="mt-1 text-brand-blue" />
              <div>
                <p className="text-sm font-semibold text-brand-muted">{g.category}</p>
                <h2 className="text-xl font-bold text-brand-blue">{g.title}</h2>
                <p className="text-brand-muted">{g.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 text-xl font-bold">All {tools.length} tests</h2>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
        {tools.map((t) => <li key={t.href}><Link href={t.href} className="inline-block py-1 font-semibold text-brand-blue underline">{t.name}</Link></li>)}
      </ul>
      <p className="mt-6"><Link href="/" className="font-semibold text-brand-blue underline">View all tools</Link></p>
    </div>
  )
}
