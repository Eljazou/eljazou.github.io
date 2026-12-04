/**
 * App.jsx — wires everything together:
 *   - picks the quality tier (3D on/low/off) and theme
 *   - starts Lenis, tracks the pointer, maps scroll position to the 3D "stage"
 *   - lazy-loads the WebGL scene behind the page
 */
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import { getQuality, motionEnabled } from './lib/quality'
import { useIsMobile } from './lib/useIsoLayout'
import { initSmoothScroll, getLenis } from './lib/smoothScroll'
import { scrollState } from './lib/store'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const Scene = lazy(() => import('./three/Scene'))
const photo = `${import.meta.env.BASE_URL}portrait.webp`

export default function App() {
  const [quality] = useState(getQuality)
  const [reduced] = useState(() => !motionEnabled()) // no GSAP / Lenis / pinning
  const with3D = quality !== 'off' // WebGL scene (needs motion and WebGL)
  const mobile = useIsMobile()
  const [ready, setReady] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  const main = useRef()

  // Theme: html[data-theme], remembered between visits, read by the 3D scene.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    scrollState.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  // Smooth scroll (skipped for reduced motion).
  useEffect(() => (reduced ? undefined : initSmoothScroll()), [reduced])

  // Pointer, normalised to -1..1 for the shaders and camera.
  useEffect(() => {
    const move = (e) => {
      scrollState.mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      scrollState.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  // Scroll -> 3D stage. Each section wrapper (including pin spacing) maps to
  // one unit of `stage`, scrubbed both ways. The footer pauses the renderer.
  useGSAP(
    () => {
      const wrappers = gsap.utils.toArray('[data-stage]', main.current)
      // Stage i-1 -> i while section i scrolls in (its top travels from the
      // bottom of the viewport to 35%). Pinned sections hold their shape for
      // the whole pin because the next section only arrives after it.
      wrappers.forEach((el, i) => {
        if (i === 0) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          end: 'top 35%',
          onUpdate: (self) => (scrollState.stage = i - 1 + self.progress),
          onLeave: () => (scrollState.stage = i),
          onLeaveBack: () => (scrollState.stage = i - 1),
        })
      })
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => (scrollState.progress = self.progress),
      })
      ScrollTrigger.create({
        trigger: document.getElementById('footer'),
        start: 'top 30%',
        onToggle: (self) => {
          scrollState.sceneVisible = !self.isActive
          window.dispatchEvent(new Event('scene-visibility'))
        },
      })
    },
    { scope: main, dependencies: [mobile, reduced] },
  )

  const onLoaded = () => {
    setReady(true)
    scrollState.intro = 1
    getLenis()?.start()
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  return (
    <>
      <a href="#main" className="label fixed left-4 top-4 z-[200] -translate-y-20 bg-lime px-3 py-2 text-on-lime focus:translate-y-0">
        Skip to content
      </a>
      {!ready && <Preloader photo={photo} onDone={onLoaded} reduced={reduced} />}
      {!with3D ? (
        <div className="scene-fallback" aria-hidden="true" />
      ) : (
        <Suspense fallback={<div className="scene-fallback" aria-hidden="true" />}>
          <Scene quality={quality} mobile={mobile} />
        </Suspense>
      )}
      <div className="overlay-fx" aria-hidden="true" />
      {!reduced && <Cursor />}
      <Nav theme={theme} onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} reduced={reduced} />

      <main id="main" ref={main} className="relative z-10">
        <div data-stage><Hero ready={ready} reduced={reduced} photo={photo} /></div>
        <div data-stage><About reduced={reduced} mobile={mobile} /></div>
        <div data-stage><Skills reduced={reduced} mobile={mobile} /></div>
        <div data-stage><Projects reduced={reduced} mobile={mobile} /></div>
        <div data-stage><Experience reduced={reduced} /></div>
        <div data-stage><Contact reduced={reduced} /></div>
      </main>
      <Footer />
    </>
  )
}
