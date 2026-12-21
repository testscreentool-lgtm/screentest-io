import Link from 'next/link'
import { Metadata } from 'next'
import { families, familyInk, tools, ToolIcon } from '../components/tools'

export const metadata: Metadata = {
  title: 'Screen Test - 13 Free Display Testing Tools',
  description:
    'Test monitors, phones & TVs with 13 free tools including black screen, white screen & dead pixel tests. Check for display defects. No download.',
}

const bars = ['#f2d43d', '#22b7b2', '#3aa765', '#d8588a', '#d9534a', '#3453cf']
const grays = [8, 20, 32, 44, 56, 68, 80, 92]

// the test card as a launcher: each region is a real link to a tool
function TestCard() {
  const region = 'cursor-pointer outline-none hover:brightness-90'
  return (
    <svg viewBox="0 0 400 400" data-testcard="" role="group" aria-label="Test card. Choose an area to open a test." className="mx-auto block w-full max-w-[150px] sm:max-w-[200px] lg:max-w-[340px]">
      <clipPath id="card"><circle cx="200" cy="200" r="188" /></clipPath>
      <g clipPath="url(#card)">
        <a href="/white-screen" aria-label="White screen test" className={region}><rect width="400" height="96" fill="#fff" /></a>
        <a href="/color-test" aria-label="Color test" className={region}>{bars.map((c, i) => <rect key={c} x={i * 66.7} y="96" width="66.8" height="130" fill={c} />)}</a>
        <a href="/contrast-test" aria-label="Contrast test" className={region}>{grays.map((l, i) => <rect key={l} x={i * 50} y="226" width="50.2" height="66" fill={`hsl(220 8% ${l}%)`} />)}</a>
        <a href="/black-screen" aria-label="Black screen test" className={region}><rect y="292" width="400" height="108" fill="#0b0e14" /></a>
      </g>
      <circle cx="200" cy="200" r="194" fill="none" stroke="#121826" strokeWidth="10" />
      <g pointerEvents="none" fontWeight="700" textAnchor="middle" className="text-[32px] lg:text-[18px]" aria-hidden="true">
        <text x="200" y="66" fill="#121826">White screen</text>
        <text x="200" y="345" fill="#fff">Black screen</text>
      </g>
    </svg>
  )
}

const button = 'flex min-h-[48px] flex-1 items-center justify-center rounded-[10px] border px-3 text-center text-[15px] font-semibold sm:flex-none sm:px-6 sm:text-base'

export default function HomePage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-10 lg:py-8">
      <div className="self-start rounded-2xl border border-brand-line bg-white p-4 lg:sticky lg:top-24 lg:p-7">
        <TestCard />
        <p className="mt-5 hidden text-center text-brand-muted lg:block">Choose an area of the test card to open that test.</p>
      </div>

      <div>
        <h1 className="mb-2 text-balance text-3xl font-extrabold sm:text-[38px]">
          Free <span className="text-brand-blue">screen test</span> for <span className="text-brand-teal">your display</span>
        </h1>
        <p className="max-w-[60ch] text-brand-muted">
          Free online tools to test monitors, laptops, phones and TVs for dead pixels and display defects.
        </p>
        <div className="mb-6 mt-4 flex gap-2.5">
          <Link href="/monitor-test" className={`${button} border-brand-blue bg-brand-blue text-white hover:brightness-110`}>Run the monitor test</Link>
          <Link href="/white-screen" className={`${button} border-brand-line bg-white text-brand-ink hover:bg-brand-bg`}>Open white screen</Link>
        </div>

        <section id="tools" aria-label="Screen testing tools">
          {families.map((f) => (
            <div key={f} id={f.toLowerCase()} className="grid scroll-mt-20 gap-1 border-t border-brand-line py-4 sm:grid-cols-[100px_minmax(0,1fr)] sm:gap-4">
              <h2 className={`text-[17px] font-bold sm:pt-2.5 ${familyInk[f]}`}>{f === 'Pixels' ? 'Pixel' : f} tests</h2>
              <ul className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
                {tools.filter((t) => t.family === f).map((t) => (
                  <li key={t.href}>
                    <Link href={t.href} className="flex h-full items-center gap-3 rounded-[10px] px-2.5 py-2 hover:bg-white">
                      <ToolIcon href={t.href} className="text-brand-blue" />
                      <span>
                        <span className="block font-semibold">{t.name}</span>
                        <span className="block text-sm leading-snug text-brand-muted">{t.description}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-8 rounded-2xl border border-brand-line bg-white p-6">
          <h2 className="mb-3 text-[22px] font-bold">How do you <span className="text-brand-blue">test a screen</span>?</h2>
          <p className="mb-3 text-brand-muted">
            Clean the display, open a test in full screen and look closely. Your screen is the test pattern; no download or account is needed.
          </p>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Use the <Link href="/white-screen" className="text-brand-blue underline">white screen</Link> to find dark dots and uneven patches.</li>
            <li>Use the <Link href="/black-screen" className="text-brand-blue underline">black screen</Link> in a dim room to find bright dots and backlight glow.</li>
            <li>Run the <Link href="/dead-pixel-test" className="text-brand-blue underline">dead pixel test</Link> to step through solid colors.</li>
            <li>Check motion with the <Link href="/response-time-test" className="text-brand-blue underline">response time test</Link> and <Link href="/refresh-rate-test" className="text-brand-blue underline">refresh rate test</Link>.</li>
          </ol>
          <p className="mt-3 text-brand-muted">
            These are visual checks. A browser cannot measure brightness in nits, contrast ratio or response time in milliseconds.
          </p>
        </section>
      </div>
    </div>
  )
}
