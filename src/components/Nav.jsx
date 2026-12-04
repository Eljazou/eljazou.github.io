/**
 * Nav.jsx — fixed top bar: monogram, section links, Morocco clock and theme toggle.
 * Hides on scroll down, returns on scroll up.
 */
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollTo } from '../lib/smoothScroll'
import { site } from '../config/site'
import { setMotion, motionOverride, systemPrefersReducedMotion } from '../lib/quality'

const LINKS = [
  ['work', '#projects'],
  ['about', '#about'],
  ['stack', '#skills'],
  ['path', '#experience'],
  ['contact', '#contact'],
]

function useClock() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: site.timezone }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Nav({ theme, onToggleTheme, reduced }) {
  const bar = useRef()
  const time = useClock()

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 'top -120',
      onUpdate: (self) => gsap.to(bar.current, { yPercent: self.direction === 1 ? -110 : 0, duration: 0.5, ease: 'power3.out', overwrite: true }),
    })
    return () => st.kill()
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    scrollTo(href)
  }

  return (
    <header ref={bar} className="nav-intro fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/60 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:px-10" aria-label="Main">
        <a href="#top" onClick={(e) => go(e, '#top')} className="group flex items-center gap-3" data-cursor>
          <span className="grid h-8 w-8 place-items-center bg-lime font-display text-sm text-on-lime">{site.initials}</span>
          <span className="label hidden text-ink sm:inline">
            {site.handle.toUpperCase()}_<span className="blink text-lime">_</span>
          </span>
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map(([name, href]) => (
            <li key={name}>
              <a href={href} onClick={(e) => go(e, href)} className="label text-mute transition-colors hover:text-lime">
                [{name}]
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <span className="label hidden text-mute md:inline" aria-label={`Local time in ${site.location}`}>
            {site.location.slice(0, 3).toUpperCase()} {time}
          </span>
          {/* Shown when motion is off, or when the visitor overrode the system setting. */}
          {(reduced || motionOverride() === 'on' || systemPrefersReducedMotion()) && (
            <button
              type="button"
              onClick={() => setMotion(reduced)}
              className={`label flex h-8 items-center gap-2 border px-3 transition-colors ${reduced ? 'border-lime bg-lime text-on-lime' : 'border-line text-ink hover:border-lime hover:text-lime'}`}
              aria-label={reduced ? 'Turn animations on' : 'Turn animations off'}
              data-cursor
            >
              <span className={`h-2 w-2 ${reduced ? 'bg-on-lime' : 'bg-lime'}`} />
              {reduced ? 'enable animations' : 'motion: on'}
            </button>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            className="label flex h-8 items-center gap-2 border border-line px-3 text-ink transition-colors hover:border-lime hover:text-lime"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            data-cursor
          >
            <span className={`h-2 w-2 ${theme === 'dark' ? 'bg-lime' : 'bg-ink'}`} />
            {theme === 'dark' ? 'dark' : 'light'}
          </button>
          <a href="#contact" onClick={(e) => go(e, '#contact')} className="label hidden h-8 items-center bg-lime px-4 text-on-lime sm:flex" data-cursor>
            hire me
          </a>
        </div>
      </nav>
    </header>
  )
}
