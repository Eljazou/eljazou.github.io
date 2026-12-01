/**
 * ProjectCard.jsx — a project card with 3D pointer tilt, a moving glare,
 * an RGB-split glitch on the image and HUD corner brackets.
 */
import { useRef } from 'react'
import { gsap } from 'gsap'
import Arrow from './Arrow'

/** Generated cover for repos without a screenshot: a seeded HUD poster. */
function Cover({ p }) {
  const seed = [...p.repo].reduce((a, c) => a + c.charCodeAt(0), 0)
  const bars = Array.from({ length: 22 }, (_, i) => ((seed * (i + 3) * 37) % 100) / 100)
  return (
    <svg viewBox="0 0 400 240" className="glitch-img h-full w-full" role="img" aria-label={`${p.title} cover`}>
      <rect width="400" height="240" fill="var(--bg)" />
      <defs>
        <pattern id={`g${seed}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="var(--line)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill={`url(#g${seed})`} />
      {bars.map((b, i) => (
        <rect key={i} x={240 + i * 7} y={200 - b * 120} width="4" height={b * 120} fill={i % 6 === 0 ? 'var(--pink)' : 'var(--lime)'} opacity={0.35 + b * 0.6} />
      ))}
      <circle cx="120" cy="120" r={52 + (seed % 20)} fill="none" stroke="var(--lime)" strokeWidth="1" strokeDasharray="3 6" />
      <circle cx="120" cy="120" r="18" fill="var(--lime)" opacity="0.85" />
      <text x="20" y="40" fill="var(--mute)" fontFamily="JetBrains Mono Variable, monospace" fontSize="11" letterSpacing="2">
        {`REPO://${p.repo.toUpperCase()}`}
      </text>
      <text x="20" y="226" fill="var(--ink)" fontFamily="Anton, sans-serif" fontSize="64" opacity="0.9">
        {String(p.index).padStart(2, '0')}
      </text>
      <text x="104" y="222" fill="var(--mute)" fontFamily="JetBrains Mono Variable, monospace" fontSize="11" letterSpacing="2">
        {(p.language || 'CODE').toUpperCase()}
      </text>
    </svg>
  )
}

export default function ProjectCard({ p, className = '', style }) {
  const card = useRef()
  const glare = useRef()

  const onMove = (e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const r = card.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    gsap.to(card.current, { rotateY: (x - 0.5) * 14, rotateX: (0.5 - y) * 12, duration: 0.6, ease: 'power3.out' })
    gsap.to(glare.current, { opacity: 1, background: `radial-gradient(400px circle at ${x * 100}% ${y * 100}%, color-mix(in srgb, var(--lime) 18%, transparent), transparent 60%)`, duration: 0.3 })
  }
  const onLeave = () => {
    gsap.to(card.current, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1, 0.5)' })
    gsap.to(glare.current, { opacity: 0, duration: 0.5 })
  }

  return (
    <article className={`project-card [perspective:1000px] ${className}`} style={style} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div ref={card} className="group hud relative flex h-full flex-col border border-line bg-panel backdrop-blur-md transition-colors duration-500 [transform-style:preserve-3d] hover:border-lime">
        <div ref={glare} className="pointer-events-none absolute inset-0 z-10 opacity-0" />
        <div className="relative aspect-[5/3] overflow-hidden border-b border-line">
          {p.image ? (
            <img src={`${import.meta.env.BASE_URL}${p.image}`} alt={`Screenshot of ${p.title}`} loading="lazy" decoding="async" width="1000" height="600" className="glitch-img h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
          ) : (
            <Cover p={p} />
          )}
          <span className="label absolute left-3 top-3 bg-bg/80 px-2 py-1 text-lime">/{String(p.index).padStart(2, '0')}</span>
          {p.demo && <span className="label absolute right-3 top-3 bg-pink px-2 py-1 text-white">live</span>}
        </div>
        <div className="flex flex-1 flex-col p-5 [transform:translateZ(30px)]">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-3xl uppercase leading-none md:text-4xl">{p.title}</h3>
            {p.stars > 0 && <span className="label shrink-0 text-mute">★ {p.stars}</span>}
          </div>
          <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-mute">{p.description}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {p.stack.map((s) => (
              <li key={s} className="label border border-line px-2 py-1 text-[0.62rem] text-ink">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex gap-5 pt-6">
            {p.url && (
              <a href={p.url} target="_blank" rel="noreferrer" className="label flex items-center gap-2 text-ink hover:text-lime" data-cursor="code">
                repo <Arrow />
              </a>
            )}
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer" className="label flex items-center gap-2 text-lime hover:text-pink" data-cursor="play">
                live demo <Arrow />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
