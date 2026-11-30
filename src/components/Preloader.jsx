/**
 * Preloader.jsx — boot screen. Waits for the fonts and the hero photo
 * (plus a short minimum so it never flashes), counts to 100, then wipes away.
 */
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const BOOT = ['init core', 'load glyphs', 'mount portrait', 'compile shaders', 'link socket']

function assetsReady(src) {
  const img = new Image()
  img.src = src
  return Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    img.decode().catch(() => {}),
    new Promise((r) => setTimeout(r, 1100)),
  ])
}

export default function Preloader({ photo, onDone, reduced }) {
  const root = useRef()

  useGSAP(
    () => {
      const count = { v: 0 }
      const num = root.current.querySelector('[data-count]')
      const bar = root.current.querySelector('[data-bar]')
      const lines = root.current.querySelectorAll('[data-boot]')
      const render = () => {
        num.textContent = String(Math.round(count.v)).padStart(3, '0')
        bar.style.transform = `scaleX(${count.v / 100})`
      }
      if (reduced) {
        assetsReady(photo).then(() => {
          gsap.to(root.current, { autoAlpha: 0, duration: 0.3, onComplete: onDone })
        })
        return
      }
      gsap.from(lines, { autoAlpha: 0, x: -10, stagger: 0.16, duration: 0.3, ease: 'steps(3)' })
      // count to 80 while loading, then to 100 once everything is in
      const fill = gsap.to(count, { v: 80, duration: 1.4, ease: 'power2.out', onUpdate: render })
      assetsReady(photo).then(() => {
        fill.kill()
        gsap
          .timeline({ onComplete: onDone })
          .to(count, { v: 100, duration: 0.5, ease: 'power3.inOut', onUpdate: render })
          .to(root.current.querySelectorAll('[data-fade]'), { autoAlpha: 0, y: -16, stagger: 0.04, duration: 0.35, ease: 'power2.in' })
          .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, '-=0.1')
      })
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg p-6 md:p-10"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div data-fade className="flex justify-between label text-mute">
        <span>//AE_PORTFOLIO</span>
        <span>SYS_BOOT v2.6</span>
      </div>
      <ul className="label space-y-1 text-mute" data-fade>
        {BOOT.map((l, i) => (
          <li key={l} data-boot>
            <span className="text-lime">&gt;</span> {l} <span className="text-lime">[ok]</span>
            {i === BOOT.length - 1 && <span className="blink">_</span>}
          </li>
        ))}
      </ul>
      <div data-fade>
        <div className="flex items-end justify-between">
          <span className="label text-mute">loading</span>
          <span data-count className="font-display text-[22vw] leading-[0.8] text-ink md:text-[14vw]">000</span>
        </div>
        <div className="mt-4 h-px bg-line">
          <div data-bar className="h-px origin-left scale-x-0 bg-lime" />
        </div>
      </div>
    </div>
  )
}
