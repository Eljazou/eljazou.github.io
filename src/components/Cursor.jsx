/**
 * Cursor.jsx — dot + trailing ring. Grows over anything with [data-cursor]
 * and shows its label (e.g. data-cursor="open"). Disabled on touch devices.
 */
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Cursor() {
  const dot = useRef()
  const ring = useRef()
  const label = useRef()

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08 })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })
    gsap.set([dot.current, ring.current], { autoAlpha: 1 })

    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
    }
    const over = (e) => {
      const t = e.target.closest('a, button, [data-cursor], input, textarea')
      const text = t?.dataset?.cursor && t.dataset.cursor !== 'true' ? t.dataset.cursor : ''
      label.current.textContent = text
      gsap.to(ring.current, { scale: t ? (text ? 2.6 : 1.7) : 1, duration: 0.35, ease: 'power3' })
      gsap.to(ring.current, { backgroundColor: text ? 'var(--lime)' : 'transparent', duration: 0.25 })
      gsap.to(dot.current, { scale: t ? 0 : 1, duration: 0.2 })
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90] hidden [@media(pointer:fine)]:block">
      <div ref={dot} className="invisible absolute -ml-[3px] -mt-[3px] h-1.5 w-1.5 bg-lime" />
      <div ref={ring} className="invisible absolute -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-lime mix-blend-difference">
        <span ref={label} className="label text-[0.3rem] text-on-lime" />
      </div>
    </div>
  )
}
