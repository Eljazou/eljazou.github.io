/**
 * Magnetic.jsx — wraps a link/button so it drifts toward the pointer.
 * `as` lets it render an <a> or <button>; all other props pass through.
 */
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Magnetic({ as: Tag = 'a', strength = 0.35, className = '', children, ...props }) {
  const el = useRef()
  const inner = useRef()
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const node = el.current
    const xTo = gsap.quickTo(node, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(node, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const ixTo = gsap.quickTo(inner.current, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const iyTo = gsap.quickTo(inner.current, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    const move = (e) => {
      const r = node.getBoundingClientRect()
      const x = e.clientX - (r.left + r.width / 2)
      const y = e.clientY - (r.top + r.height / 2)
      xTo(x * strength); yTo(y * strength); ixTo(x * strength * 0.4); iyTo(y * strength * 0.4)
    }
    const leave = () => { xTo(0); yTo(0); ixTo(0); iyTo(0) }
    node.addEventListener('pointermove', move)
    node.addEventListener('pointerleave', leave)
    return () => {
      node.removeEventListener('pointermove', move)
      node.removeEventListener('pointerleave', leave)
    }
  }, [strength])
  return (
    <Tag ref={el} className={`inline-flex ${className}`} {...props}>
      <span ref={inner} className="inline-flex items-center gap-3">{children}</span>
    </Tag>
  )
}
