import Link from 'next/link'
import { Metadata } from 'next'
import { families, familyMeta, tools, Glyph } from '../components/tools'
import HeroInteractive from '../components/HeroInteractive'
import ScreenReadout from '../components/ScreenReadout'
import PageMenu from '../components/PageMenu'
import GlowScope from '../components/GlowScope'
import Reveal from '../components/Reveal'

export const metadata: Metadata = {
  title: 'Screen Test - 13 Free Display Testing Tools',
  description:
    'Test monitors, phones & TVs with 13 free tools including black screen, white screen & dead pixel tests. Check for display defects. No download.',
}

const heading: Record<string, React.ReactNode> = {
  Light: <>Light <em className="gb">tests</em></>,
  Pixels: <>Pixel <em className="gr">tests</em></>,
  Motion: <>Motion <em className="gt">tests</em></>,
  Setup: <>Setup <em className="gg">tests</em></>,
}

// the four network lines in the hero: decoration only
function Topology() {
  return (
    <div className="topo" aria-hidden="true">
      <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="home-trace" x1="0" x2="1"><stop offset="0" stopColor="#2446d8" /><stop offset=".5" stopColor="#12a5a0" /><stop offset="1" stopColor="#b8860b" /></linearGradient></defs>
        <g className="lines" fill="none" stroke="url(#home-trace)" strokeWidth="1.4">
          <path d="M30 40C400 10 640 190 830 300" /><path d="M1410 40C1200 20 1000 200 860 300" /><path d="M1410 720C1200 740 1000 520 860 420" /><path d="M30 720C400 750 640 540 830 420" />
        </g>
        <g className="nodes"><circle cx="30" cy="40" r="6" /><circle cx="1410" cy="40" r="6" /><circle cx="1410" cy="720" r="6" /><circle cx="30" cy="720" r="6" /></g>
      </svg>
    </div>
  )
}

function Lens() {
  const px: React.ReactNode[] = []
  for (let y = 0; y < 6; y++) for (let x = 0; x < 10; x++) {
    const X = 20 + x * 66, Y = 14 + y * 66, dead = x === 2 && y === 2, stuck = x === 6 && y === 1
    ;['#ff2a20', '#00d95a', '#2a5cff'].forEach((col, i) => px.push(<rect key={`${x}-${y}-${i}`} x={X + i * 20} y={Y} width="17" height="58" fill={dead ? '#1c1d20' : stuck ? (i ? '#1c1d20' : col) : col} opacity={dead || stuck ? 1 : 0.5} />))
  }
  const tag = (l: string, x: number, y: number, tx: number, ty: number) => (<g key={l}><path d={`M${x} ${y}L${tx} ${ty}`} stroke="#fff" strokeWidth="1.5" /><circle cx={tx} cy={ty} r="17" fill="#fff" /><text x={tx} y={ty + 6} textAnchor="middle" fontSize="17" fontWeight="800" fill="#121315">{l}</text></g>)
  return (
    <svg viewBox="0 0 700 420" role="img" aria-label="Magnified pixels showing a dead pixel, a stuck red subpixel and a speck of dust">
      {px}
      <radialGradient id="home-dust"><stop offset=".35" stopColor="#4a3f30" /><stop offset="1" stopColor="#4a3f30" stopOpacity="0" /></radialGradient>
      <ellipse cx="520" cy="300" rx="62" ry="48" fill="url(#home-dust)" />
      <rect x={20 + 132 - 5} y={14 + 132 - 5} width="67" height="68" fill="none" stroke="#fff" strokeWidth="2" /><rect x={20 + 396 - 5} y={14 + 66 - 5} width="67" height="68" fill="none" stroke="#fff" strokeWidth="2" />
      {tag('A', 184, 213, 120, 390)}{tag('B', 448, 110, 500, 30)}{tag('C', 560, 320, 650, 385)}
    </svg>
  )
}

export default function HomePage() {
  return (
    <>
      <section className="hero"><Topology /><HeroInteractive /></section>

      <div className="stats"><div className="wrap"><dl>
        <div><dt><b>13</b></dt><dd>free display tools, from solid colors to motion checks</dd></div>
        <div><dt><b>4</b></dt><dd>test families: light, pixels, motion and setup</dd></div>
        <div><dt><b>0</b></dt><dd>downloads or accounts needed to run a test</dd></div>
        <div><dt><ScreenReadout /></dt><dd>the screen size your browser reports, not a measurement</dd></div>
      </dl></div></div>

      <PageMenu items={[...families.map((f) => ({ id: f.toLowerCase(), label: f })), { id: 'how', label: 'How to test' }]} />

      <section id="tools" className="tools" aria-label="Screen testing tools"><div className="wrap">
        <Reveal className="sechead"><p className="eyebrow">Choose a test</p><h2>Choose what to <em className="gt">inspect</em></h2><p>Each picture is a miniature of what the tool puts on your screen.</p></Reveal>
        {families.map((f) => {
          const list = tools.filter((t) => t.family === f)
          return (
            <Reveal key={f} className="family" id={f.toLowerCase()}>
              <div className="fhead"><span className="num" aria-hidden="true">{familyMeta[f].num}</span><h2>{heading[f]}</h2><p>{familyMeta[f].blurb}</p><span className="cnt">{list.length} tools</span></div>
              <GlowScope as="ul">
                {list.map((t) => (
                  <li key={t.href}>
                    <Link className={`glow ${familyMeta[f].tone}`} href={t.href}>
                      <span className="glow-fx" aria-hidden="true" />
                      <Glyph href={t.href} />
                      <span className="tx"><strong>{t.name}{t.href === '/pixel-fixer' && <b className="tag">Flashing light</b>}</strong><small>{t.description}</small></span>
                      <svg className="go" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </Link>
                  </li>
                ))}
              </GlowScope>
            </Reveal>
          )
        })}
      </div></section>

      <section className="loupe"><div className="wrap lgrid">
        <Reveal className="glass lens"><Lens /></Reveal>
        <Reveal>
          <p className="eyebrow">Under the glass</p>
          <h2>Dead, stuck or <em className="gr">just dust</em>?</h2>
          <p className="lp">Every pixel is three strips of light: red, green and blue. Which strips misbehave tells you what you are looking at.</p>
          <dl><div><dt>A · Dead</dt><dd>All three stay off. A dark dot on every color.</dd></div><div><dt>B · Stuck</dt><dd>One strip stays lit. Easiest to see on black.</dd></div><div><dt>C · Dust</dt><dd>Soft edges, covers several pixels, wipes off.</dd></div></dl>
          <p className="note">Illustration, magnified. Real defects vary by panel.</p>
          <p className="lk"><Link href="/dead-pixel-test">Dead pixel test</Link><Link href="/stuck-pixel-test">Stuck pixel test</Link></p>
        </Reveal>
      </div></section>

      <section id="how" className="how"><div className="wrap">
        <Reveal className="glass howp">
          <h2>How do you <em className="gb">test a screen</em>?</h2>
          <p className="lp">Clean the display, open a test in full screen and look closely. Your screen is the test pattern; no download or account is needed.</p>
          <ol className="steps">
            <li>Use the <Link href="/white-screen">white screen</Link> to find dark dots and uneven patches.</li>
            <li>Use the <Link href="/black-screen">black screen</Link> in a dim room to find bright dots and backlight glow.</li>
            <li>Run the <Link href="/dead-pixel-test">dead pixel test</Link> to step through solid colors.</li>
            <li>Check motion with the <Link href="/response-time-test">response time test</Link> and <Link href="/refresh-rate-test">refresh rate test</Link>.</li>
          </ol>
          <p className="note">These are visual checks. A browser cannot measure brightness in nits, contrast ratio or response time in milliseconds.</p>
        </Reveal>
      </div></section>
    </>
  )
}
