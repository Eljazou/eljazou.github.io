/**
 * Hero.jsx — name, role, tagline, photo with depth layers, CTAs.
 * The intro timeline runs once the preloader is gone (`ready`);
 * on scroll the text and photo drift apart (parallax) and fade.
 */
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/SplitText'
import Magnetic from '../components/Magnetic'
import Arrow from '../components/Arrow'
import { scrollTo } from '../lib/smoothScroll'
import { site } from '../config/site'
import github from '../data/github.json'

gsap.registerPlugin(SplitText)

export default function Hero({ ready, reduced, photo }) {
  const root = useRef()
  const tilt = useRef()

  // Intro: letters rise, photo unmasks behind a scan bar, HUD bits blink in.
  useGSAP(
    () => {
      if (!ready) return
      const q = gsap.utils.selector(root)
      if (reduced) {
        gsap.set(q('[data-intro]'), { autoAlpha: 1 })
        return
      }
      const split = SplitText.create(q('[data-name]'), { type: 'chars', mask: 'chars' })
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.set(q('[data-intro]'), { autoAlpha: 1 })
        .from(split.chars, { yPercent: 115, duration: 1.3, stagger: 0.035 })
        .from(q('[data-photo]'), { clipPath: 'inset(100% 0 0 0)', duration: 1.6, ease: 'expo.inOut' }, 0.1)
        .from(q('[data-scan]'), { top: '100%', duration: 1.6, ease: 'expo.inOut' }, 0.1)
        .to(q('[data-scan]'), { autoAlpha: 0, duration: 0.3 }, 1.6)
        .from(q('[data-fade]'), { autoAlpha: 0, y: 24, stagger: 0.07, duration: 1 }, 0.5)
        .fromTo(q('[data-hud]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06, stagger: { each: 0.1, repeat: 4, yoyo: true }, onComplete: () => gsap.set(q('[data-hud]'), { autoAlpha: 1 }) }, 0.9)
        .from(document.querySelector('.nav-intro'), { yPercent: -100, duration: 1 }, 0.6)

      // Scroll parallax: text lifts faster than the photo, everything fades out.
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        .to(q('[data-text]'), { yPercent: -18, autoAlpha: 0.1, ease: 'none' }, 0)
        .to(q('[data-photo-wrap]'), { yPercent: 12, scale: 0.94, ease: 'none' }, 0)
        .to(q('[data-hud-layer]'), { yPercent: -10, ease: 'none' }, 0)
    },
    { scope: root, dependencies: [ready] },
  )

  // Pointer tilt: three layers at different depths give the photo real 3D parallax.
  const onMove = (e) => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const r = tilt.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    gsap.to(tilt.current, { rotateY: x * 10, rotateX: -y * 8, duration: 0.8, ease: 'power3.out' })
  }
  const onLeave = () => gsap.to(tilt.current, { rotateY: 0, rotateX: 0, duration: 1.2, ease: 'elastic.out(1, 0.5)' })

  const topLang = site.topLanguage ?? github.topLanguages?.[0]?.name ?? 'Java'

  return (
    <section id="top" ref={root} className="relative flex min-h-svh flex-col justify-end overflow-clip pt-24 pb-10 md:pb-14" aria-label="Introduction">
      <div className="mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 items-center gap-8 px-5 md:px-10 lg:grid-cols-12">
        {/* Text */}
        <div data-text className="order-2 lg:order-1 lg:col-span-7">
          <p data-intro data-fade className="label invisible mb-6 flex items-center gap-3 text-mute">
            <span className="h-2 w-2 bg-lime" /> {site.role} · {site.location}
          </p>
          <h1 data-intro className="invisible font-display uppercase leading-[0.86] tracking-tight text-ink">
            <span data-name className="block whitespace-nowrap text-[17vw] lg:text-[min(9.6vw,172px)]">{site.firstName}</span>
            <span data-name className="block whitespace-nowrap text-[17vw] lg:text-[min(9.6vw,172px)]">
              {site.lastName}
              <span className="text-lime">.</span>
            </span>
          </h1>
          <div data-intro data-fade className="invisible mt-8 max-w-xl">
            <p className="label inline bg-lime px-2 py-1 text-on-lime">Code without limits.</p>
            <p className="mt-5 text-lg leading-relaxed text-mute md:text-xl">{site.tagline}</p>
          </div>
          <div data-intro data-fade className="invisible mt-10 flex flex-wrap items-center gap-4">
            <Magnetic href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('#projects') }} className="label h-14 items-center border border-lime bg-lime px-7 text-on-lime" data-cursor>
              &gt; view work_ <Arrow />
            </Magnetic>
            <Magnetic href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }} className="label h-14 items-center border border-line px-7 text-ink hover:border-lime" data-cursor>
              contact me_
            </Magnetic>
          </div>
        </div>

        {/* Photo with depth layers */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end" onPointerMove={onMove} onPointerLeave={onLeave} style={{ perspective: '1200px' }}>
          <div data-photo-wrap className="relative w-[64vw] max-w-[460px] sm:w-[48vw] lg:w-full">
            <div ref={tilt} className="relative [transform-style:preserve-3d]">
              {/* back plate */}
              <div data-intro className="invisible absolute inset-[6%_4%_0_8%] border border-line [transform:translateZ(-60px)]" style={{ background: 'radial-gradient(70% 60% at 50% 40%, color-mix(in srgb, var(--lime) 22%, transparent), transparent 70%)' }} />
              {/* the photo */}
              <div data-photo className="relative [transform:translateZ(0px)]" style={{ clipPath: 'inset(0% 0 0 0)' }}>
                <img
                  src={photo}
                  alt={`Portrait of ${site.name}`}
                  width="846"
                  height="900"
                  fetchPriority="high"
                  className="relative block h-auto w-full select-none [filter:contrast(1.05)_saturate(0.92)]"
                  style={{ maskImage: 'linear-gradient(to bottom, #000 72%, transparent 99%)', WebkitMaskImage: 'linear-gradient(to bottom, #000 72%, transparent 99%)' }}
                  draggable="false"
                />
                <div data-scan className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-lime shadow-[0_0_24px_var(--lime)]" />
              </div>
              {/* front HUD layer */}
              <div data-hud-layer className="pointer-events-none absolute inset-0 [transform:translateZ(70px)]">
                <span data-hud className="hud absolute inset-[4%_0_10%_2%]" />
                <span data-hud className="label absolute -left-2 top-[8%] -translate-x-full text-mute max-lg:hidden">SUBJECT_01</span>
                <span data-hud className="label absolute right-0 top-[2%] bg-bg/70 px-2 py-1 text-lime">● ONLINE</span>
                <div data-hud className="label absolute bottom-[14%] -left-4 border border-lime bg-bg/80 px-3 py-2 text-lime backdrop-blur md:-left-10">
                  OPEN TO<br />PFE INTERNSHIP<br /><span className="text-mute">2027_</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom HUD row */}
      <div data-intro data-fade className="invisible mx-auto mt-10 grid w-full max-w-[1600px] grid-cols-2 gap-y-4 border-t border-line px-5 pt-5 label text-mute md:grid-cols-4 md:px-10">
        <span><span className="text-lime">{String(github.stats?.repos ?? 30).padStart(2, '0')}</span> public repos</span>
        <span><span className="text-lime">{topLang}</span> top language</span>
        <span className="hidden md:inline">based in <span className="text-ink">{site.location}</span></span>
        <span className="flex items-center gap-2 justify-self-end">scroll <span className="inline-block h-4 w-px animate-pulse bg-lime" /></span>
      </div>
    </section>
  )
}
