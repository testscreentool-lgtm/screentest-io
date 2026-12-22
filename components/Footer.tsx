import Link from 'next/link'
import { families, tools, Mark } from './tools'

const pages = [['About Us', '/about'], ['Contact', '/contact'], ['Guides', '/guides'], ['Privacy Policy', '/privacy'], ['Terms of Service', '/terms']]

export default function Footer() {
  return (
    <footer className="st site-foot">
      <div className="wrap fgrid">
        <div className="fbrand">
          <p className="fb"><Mark id="mark-footer" /><span>Screen<em className="gt">Test</em></span></p>
          <p>Free browser-based display tests for dead pixels, backlight bleed, color tint, brightness and motion. No download, no account, no ad or analytics scripts.</p>
          <ul>{pages.map(([name, href]) => <li key={href}><Link href={href}>{name}</Link></li>)}</ul>
        </div>
        {families.map((f) => (
          <div key={f}>
            <h3>{f === 'Pixels' ? 'Pixel' : f} tests</h3>
            {tools.filter((t) => t.family === f).map((t) => <Link key={t.href} href={t.href}>{t.name}</Link>)}
          </div>
        ))}
      </div>
      <div className="wrap fbase">
        <span>&copy; {new Date().getFullYear()} ScreenTest. All Rights Reserved.</span>
        <span>Browser tests show patterns for you to judge by eye. They cannot measure brightness, contrast ratio or response time.</span>
      </div>
    </footer>
  )
}
