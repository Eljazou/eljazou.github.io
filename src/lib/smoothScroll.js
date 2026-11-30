/**
 * smoothScroll.js — Lenis smooth scrolling, driven by GSAP's ticker so
 * Lenis, ScrollTrigger and the scrubbed timelines all share one clock.
 */
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from './store'

gsap.registerPlugin(ScrollTrigger)

let lenis = null

export function initSmoothScroll() {
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
  lenis.on('scroll', (e) => {
    scrollState.velocity = e.velocity
    ScrollTrigger.update()
  })
  const raf = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  lenis.stop() // released when the intro finishes
  window.__lenis = lenis // handy for debugging and automated screenshots
  return () => {
    gsap.ticker.remove(raf)
    lenis.destroy()
    lenis = null
  }
}

export const getLenis = () => lenis

/** Scroll to a section (#id or element). Falls back to native scrolling. */
export function scrollTo(target) {
  if (lenis) lenis.scrollTo(target, { duration: 1.6, offset: 0 })
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}
