/**
 * Experience.jsx — timeline. The spine draws itself as you scroll (scrubbed),
 * each node lights up when the line reaches it. The particle helix sits left.
 */
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import SectionHead from '../components/SectionHead'
import { timeline } from '../config/site'
import { sectionReveals } from '../lib/reveal'

export default function Experience({ reduced }) {
  const root = useRef()

  useGSAP(
    () => {
      if (reduced) return
      sectionReveals(root.current)
      const list = root.current.querySelector('[data-list]')
      gsap.from(root.current.querySelector('[data-spine]'), {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 60%', scrub: true },
      })
      gsap.utils.toArray('[data-item]', root.current).forEach((item) => {
        gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 72%', toggleActions: 'play none none reverse' } })
          .from(item.querySelector('[data-node]'), { scale: 0, duration: 0.5, ease: 'back.out(3)' })
          .from(item.querySelector('[data-body]'), { autoAlpha: 0, x: 24, duration: 0.9, ease: 'expo.out' }, 0)
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section id="experience" ref={root} aria-labelledby="exp-title" className="relative mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <SectionHead index={5} title="PATH" meta="SYS_05 · LOG" />
      <div className="grid gap-12 lg:grid-cols-12">
        <h3 id="exp-title" data-split className="font-display text-5xl uppercase leading-[0.95] md:text-7xl lg:col-span-4 lg:col-start-6">
          Education <span className="text-lime">&amp;</span> experience
        </h3>
        <ol data-list className="relative lg:col-span-7 lg:col-start-6">
          <span className="absolute bottom-0 left-[7px] top-2 w-px bg-line" aria-hidden="true" />
          <span data-spine className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-lime" aria-hidden="true" />
          {timeline.map((t) => (
            <li key={`${t.when}-${t.title}`} data-item className="relative overflow-x-clip pb-14 pl-12 last:pb-0">
              <span data-node className={`absolute left-0 top-1.5 h-[15px] w-[15px] border ${t.kind === 'Next' ? 'border-pink bg-pink' : 'border-lime bg-bg'}`} aria-hidden="true" />
              <div data-body className="border border-line bg-panel p-5 backdrop-blur-sm transition-colors hover:border-lime">
                <p className="label flex flex-wrap justify-between gap-2">
                  <span className="text-lime">{t.when}</span>
                  <span className={t.kind === 'Next' ? 'text-pink' : 'text-mute'}>[{t.kind}]</span>
                </p>
                <h4 className="mt-3 font-display text-3xl uppercase leading-none">{t.title}</h4>
                <p className="label mt-2 text-mute">{t.where}</p>
                <p className="mt-3 text-mute">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
