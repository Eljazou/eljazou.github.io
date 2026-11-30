/**
 * reveal.js — shared scroll-reveal helpers, called inside useGSAP scopes.
 *   [data-split]   text split into masked lines that rise in
 *   [data-reveal]  fades and rises in
 *   .reveal-head   section header row, its rule draws across
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export function sectionReveals(scope) {
  const q = gsap.utils.selector(scope)

  q('.reveal-head').forEach((head) => {
    gsap.timeline({ scrollTrigger: { trigger: head, start: 'top 85%' } })
      .from(head.children, { autoAlpha: 0, y: 12, stagger: 0.06, duration: 0.6, ease: 'power3.out' })
      .from(head.querySelector('[data-line]'), { scaleX: 0, duration: 1.1, ease: 'expo.out' }, 0.1)
  })

  q('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        }),
    })
  })

  const items = q('[data-reveal]')
  if (!items.length) return
  ScrollTrigger.batch(items, {
    start: 'top 88%',
    onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 1, ease: 'expo.out', overwrite: true }),
  })
  gsap.set(items, { autoAlpha: 0 })
}
