/**
 * About.jsx — pinned on desktop: while the particles form the initials,
 * the bio, the "what I do" rows and the learning list slide in beside them.
 */
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import SectionHead from '../components/SectionHead'
import { about, site } from '../config/site'
import { sectionReveals } from '../lib/reveal'

export default function About({ reduced, mobile }) {
  const root = useRef()
  const pin = useRef()

  useGSAP(
    () => {
      if (reduced) return
      sectionReveals(root.current)
      const q = gsap.utils.selector(root)
      if (mobile) {
        gsap.from(q('[data-row]'), { autoAlpha: 0, x: -30, stagger: 0.1, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: q('[data-rows]')[0], start: 'top 85%' } })
        gsap.from(q('[data-learn]'), { autoAlpha: 0, y: 20, stagger: 0.08, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: q('[data-learn]')[0], start: 'top 90%' } })
        return
      }
      // pinned, scrubbed sequence
      gsap.timeline({
        scrollTrigger: { trigger: pin.current, start: 'top top', end: '+=110%', pin: true, scrub: true },
        defaults: { ease: 'power2.out' },
      })
        .from(q('[data-row]'), { autoAlpha: 0, xPercent: -12, stagger: 0.15, duration: 0.5 })
        .from(q('[data-learn]'), { autoAlpha: 0, y: 30, stagger: 0.12, duration: 0.5 }, '-=0.2')
        .from(q('[data-scrub-bar]'), { scaleX: 0, duration: 1.2, ease: 'none' }, 0)
        .to({}, { duration: 0.4 }) // hold before unpinning
    },
    { scope: root, dependencies: [reduced, mobile] },
  )

  return (
    <section id="about" ref={root} aria-labelledby="about-title" className="relative">
      <div ref={pin} className="mx-auto flex min-h-svh max-w-[1600px] flex-col justify-center px-5 py-24 md:px-10">
        <SectionHead index={2} title="ABOUT" meta="SYS_02 · WHO_AM_I" />
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 id="about-title" data-split className="font-display text-5xl uppercase leading-[0.95] md:text-6xl xl:text-7xl">
              I build systems that <span className="text-lime">do real work,</span> then teach them to think.
            </h3>
            {about.bio.map((p) => (
              <p key={p.slice(0, 20)} data-split className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
                {p}
              </p>
            ))}
            <div className="mt-8 h-px w-full max-w-xl bg-line">
              <div data-scrub-bar className="h-px origin-left bg-lime" />
            </div>
          </div>

          {/* right column: the particle initials float in the empty top half */}
          <div className="flex flex-col justify-end lg:col-span-6 lg:col-start-7 lg:min-h-[64vh]">
            <div className="grid gap-6 xl:grid-cols-2">
              <dl data-rows className="divide-y divide-line border-y border-line bg-panel backdrop-blur-sm">
                {about.doing.map((d, i) => (
                  <div key={d.k} data-row className="px-4 py-3">
                    <dt className="label flex gap-3 text-ink"><span className="text-lime">0{i + 1}</span>{d.k}</dt>
                    <dd className="mt-1 text-sm text-mute">{d.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="hud border border-line bg-panel p-5 backdrop-blur-sm">
                <p className="label mb-4 flex justify-between text-mute">
                  <span>// currently_learning</span>
                  <span className="text-pink">● live</span>
                </p>
                <ul className="space-y-2 font-mono text-sm">
                  {about.learning.map((l) => (
                    <li key={l} data-learn className="flex gap-3">
                      <span className="text-lime">&gt;</span> {l}
                    </li>
                  ))}
                </ul>
                <p className="label mt-5 text-mute">{site.status}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
