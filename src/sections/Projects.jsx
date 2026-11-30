/**
 * Projects.jsx — featured GitHub repos.
 * Desktop: the section pins and scrolling turns a curved 3D carousel; cards
 * swing along an arc and move in depth (z) while the camera flies down the
 * particle tunnel. Mobile / reduced motion: a plain grid with reveals.
 */
import { useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import SectionHead from '../components/SectionHead'
import ProjectCard from '../components/ProjectCard'
import Arrow from '../components/Arrow'
import { getProjects } from '../lib/projects'
import { sectionReveals } from '../lib/reveal'
import { site } from '../config/site'

export default function Projects({ reduced, mobile }) {
  const root = useRef()
  const stage = useRef()
  const projects = useMemo(getProjects, [])
  const carousel = !reduced && !mobile

  useGSAP(
    () => {
      if (reduced) return
      sectionReveals(root.current)
      if (!carousel) return

      const cards = gsap.utils.toArray('.project-card', stage.current)
      const counter = root.current.querySelector('[data-counter]')
      const progressBar = root.current.querySelector('[data-progress]')
      const n = cards.length
      const step = 0.42 // radians between cards on the arc
      const R = () => Math.min(window.innerWidth * 0.9, 1300) // arc radius

      // Place every card on the arc for a given carousel position.
      const layout = (pos) => {
        const r = R()
        cards.forEach((card, i) => {
          const a = (i - pos) * step
          const x = Math.sin(a) * r
          const z = (Math.cos(a) - 1) * r
          const d = Math.abs(i - pos)
          gsap.set(card, {
            x,
            z,
            rotateY: (-a * 180) / Math.PI,
            autoAlpha: d > 2.6 ? 0 : 1 - d * 0.22,
            zIndex: 100 - Math.round(d * 10),
            pointerEvents: d < 0.5 ? 'auto' : 'none',
          })
        })
        counter.textContent = String(Math.min(n, Math.round(pos) + 1)).padStart(2, '0')
      }

      const state = { pos: 0 }
      layout(state.pos)
      gsap.to(state, {
        pos: n - 1,
        ease: 'none',
        onUpdate: () => {
          layout(state.pos)
          progressBar.style.transform = `scaleX(${state.pos / (n - 1)})`
        },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${n * window.innerHeight * 0.7}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
    },
    { scope: root, dependencies: [carousel, reduced] },
  )

  return (
    <section id="projects" ref={root} aria-labelledby="projects-title" className={`relative ${carousel ? 'h-svh overflow-hidden' : ''}`}>
      <div className={`mx-auto flex max-w-[1600px] flex-col px-5 md:px-10 ${carousel ? 'h-full pt-24 pb-8' : 'py-28'}`}>
        <SectionHead index={4} title="SELECTED_WORK" meta="SYS_04 · FROM GITHUB" />
        <div className="flex items-end justify-between gap-6">
          <h3 id="projects-title" data-split className="font-display text-5xl uppercase leading-[0.95] md:text-7xl">
            Things I <span className="text-lime">built</span>
          </h3>
          {carousel && (
            <p className="label hidden text-mute md:block">
              <span data-counter className="text-lime">01</span> / {String(projects.length).padStart(2, '0')} · scroll to rotate
            </p>
          )}
        </div>

        {carousel ? (
          <>
            <div ref={stage} className="relative mt-6 flex-1 [perspective:1600px]">
              <div className="absolute inset-0 [transform-style:preserve-3d]">
                {projects.map((p) => (
                  <ProjectCard key={p.repo} p={p} className="absolute left-1/2 top-1/2 h-[min(62vh,560px)] w-[min(30vw,440px)] -translate-x-1/2 -translate-y-1/2 will-change-transform" />
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <div className="h-px flex-1 bg-line">
                <div data-progress className="h-px origin-left scale-x-0 bg-lime" />
              </div>
              <a href={site.github} target="_blank" rel="noreferrer" className="label flex items-center gap-2 text-mute hover:text-lime">
                all repos <Arrow />
              </a>
            </div>
          </>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <div key={p.repo} data-reveal>
                <ProjectCard p={p} className="h-full" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
