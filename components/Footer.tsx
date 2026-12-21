import Link from 'next/link'
import { families, familyInk, tools, Mark } from './tools'

const pages = [['About Us', '/about'], ['Contact', '/contact'], ['Guides', '/guides'], ['Privacy Policy', '/privacy'], ['Terms of Service', '/terms']]
const link = 'inline-block py-1 text-brand-muted hover:text-brand-ink hover:underline'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-line bg-white text-brand-ink">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <p className="flex items-center gap-2.5 text-xl font-extrabold"><Mark id="mark-footer" />ScreenTest</p>
            <p className="mt-3 max-w-sm text-brand-muted">
              Free browser-based display tests for dead pixels, backlight bleed, color tint, brightness and motion.
              No download, no account, no ad or analytics scripts.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 lg:block">
              {pages.map(([name, href]) => <li key={href}><Link href={href} className={link}>{name}</Link></li>)}
            </ul>
          </div>
          {families.map((f) => (
            <div key={f}>
              <p className={`mb-2 font-bold ${familyInk[f]}`}>{f === 'Pixels' ? 'Pixel' : f} tests</p>
              <ul>
                {tools.filter((t) => t.family === f).map((t) => <li key={t.href}><Link href={t.href} className={link}>{t.short}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 border-t border-brand-line pt-6 text-sm text-brand-muted">&copy; {new Date().getFullYear()} ScreenTest. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
