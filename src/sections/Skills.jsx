/**
 * Skills.jsx — grouped stack with animated level bars, plus the 3D tag sphere.
 * The particles behind form a wireframe globe around the sphere.
 */
import { useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import SectionHead from '../components/SectionHead'
import TagSphere from '../components/TagSphere'
import { skills } from '../config/site'
import { sectionReveals } from '../lib/reveal'
import github from '../data/github.json'

export default function Skills({ reduced, mobile }) {
  const root = useRef()
  const tags = useMemo(() => skills.flatMap((g) => g.items.map((i) => i.name)), [])

  useGSAP(
    () => {
      if (reduced) return
      sectionReveals(root.current)
      gsap.utils.toArray('[data-group]', root.current).forEach((g) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: g, start: 'top 85%' } })
        tl.from(g.querySelectorAll('[data-skill]'), { autoAlpha: 0, x: -16, stagger: 0.05, duration: 0.6, ease: 'expo.out' })
          .from(g.querySelectorAll('[data-bar]'), { scaleX: 0, stagger: 0.05, duration: 1.2, ease: 'expo.out' }, 0.1)
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section id="skills" ref={root} aria-labelledby="skills-title" className="relative mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <SectionHead index={3} title="STACK" meta="SYS_03 · MODULES_LOADED" />
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h3 id="skills-title" data-split className="mb-12 font-display text-5xl uppercase leading-[0.95] md:text-7xl">
            Tools I ship <span className="text-lime">with</span>
          </h3>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group} data-group>
                <p className="label mb-4 flex items-center gap-2 text-lime">
                  <span className="h-px w-6 bg-lime" /> {g.group}
                </p>
                <ul className="space-y-3">
                  {g.items.map((s) => (
                    <li key={s.name} data-skill>
                      <div className="mb-1 flex justify-between font-mono text-sm">
                        <span>{s.name}</span>
                        <span className="text-mute">{s.level}%</span>
                      </div>
                      <div className="h-[3px] bg-line" role="meter" aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.name} level`}>
                        <div data-bar className="h-full origin-left bg-lime" style={{ width: `${s.level}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {github.topLanguages?.length > 0 && (
            <div data-reveal className="mt-12 border border-line bg-panel p-5 backdrop-blur-sm">
              <p className="label mb-3 text-mute">// languages across my GitHub repos</p>
              <div className="flex h-2 w-full overflow-hidden">
                {github.topLanguages.map((l, i) => (
                  <span key={l.name} style={{ width: `${l.pct}%`, opacity: 1 - i * 0.11 }} className={i % 2 ? 'bg-pink' : 'bg-lime'} />
                ))}
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-mute">
                {github.topLanguages.map((l) => (
                  <li key={l.name}>
                    <span className="text-ink">{l.name}</span> {l.pct}%
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="flex justify-center self-stretch lg:col-span-6">
          <div className="flex w-full justify-center lg:sticky lg:top-[calc(50svh-260px)] lg:h-[520px]">
          <TagSphere tags={tags} radius={mobile ? 140 : 210} reduced={reduced} />
          </div>
        </div>
      </div>
    </section>
  )
}
