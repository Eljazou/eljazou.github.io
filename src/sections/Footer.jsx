/**
 * Footer.jsx — solid panel that slides over the 3D scene (the render loop
 * pauses while it covers the canvas), with a marquee, links and back-to-top.
 */
import { site } from '../config/site'
import { scrollTo } from '../lib/smoothScroll'
import Arrow from '../components/Arrow'

const WORDS = ['JAVA', 'SPRING', 'REACT', 'ANGULAR', 'AI AGENTS', 'FLUTTER', 'THREE.JS']

function Barcode() {
  const bars = [...site.handle + site.initials].flatMap((c) => [c.charCodeAt(0) % 3 + 1, (c.charCodeAt(0) >> 2) % 3 + 1])
  let x = 0
  return (
    <svg viewBox="0 0 120 30" className="h-8 w-32" aria-hidden="true">
      {bars.map((w, i) => {
        const r = i % 2 === 0 ? <rect key={i} x={x} y="0" width={w} height="30" fill="currentColor" /> : null
        x += w + 1
        return r
      })}
    </svg>
  )
}

export default function Footer() {
  return (
    <footer id="footer" className="relative z-10 overflow-hidden border-t border-line bg-bg">
      <div className="hazard h-3 opacity-80" aria-hidden="true" />
      <div className="overflow-hidden border-b border-line py-6" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 font-display text-[12vw] uppercase leading-none text-ink md:text-[8vw]">
          {[...WORDS, ...WORDS].map((w, i) => (
            <span key={i} className="flex items-center gap-10">
              {w} <span className="text-lime">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-12 md:grid-cols-4 md:px-10">
        <div>
          <p className="font-display text-3xl uppercase">{site.name}</p>
          <p className="label mt-2 text-mute">{site.roleLine}</p>
        </div>
        <nav aria-label="Footer" className="label space-y-2 text-mute">
          {['about', 'skills', 'projects', 'experience', 'contact'].map((id) => (
            <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollTo(`#${id}`) }} className="block hover:text-lime">
              _{id}
            </a>
          ))}
        </nav>
        <div className="label space-y-2 text-mute">
          <a href={site.github} target="_blank" rel="noreferrer" className="block hover:text-lime">[github]</a>
          {!site.linkedin.includes('YOUR-LINKEDIN') && <a href={site.linkedin} target="_blank" rel="noreferrer" className="block hover:text-lime">[linkedin]</a>}
          <a href={`mailto:${site.email}`} className="block hover:text-lime">[email]</a>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <button type="button" onClick={() => scrollTo('#top')} className="label flex items-center gap-2 border border-line px-4 py-3 hover:border-lime hover:text-lime" data-cursor>
            back to top <Arrow className="h-3.5 w-3.5 -rotate-45" />
          </button>
          <div className="text-ink"><Barcode /></div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1600px] justify-between border-t border-line px-5 py-5 label text-mute md:px-10">
        <span>© {new Date().getFullYear()} {site.handle.toUpperCase()}</span>
        <span>&gt; access granted_</span>
      </div>
    </footer>
  )
}
