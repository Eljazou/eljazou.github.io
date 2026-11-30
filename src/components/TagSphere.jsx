/**
 * TagSphere.jsx — a 3D cloud of tech names on a Fibonacci sphere.
 * Pure DOM + CSS transforms (readable, selectable, accessible), projected
 * with a little matrix math each frame. Follows the pointer; idles otherwise.
 * Only animates while it is on screen.
 */
import { useEffect, useRef } from 'react'

export default function TagSphere({ tags, radius = 200, reduced }) {
  const box = useRef()
  const items = useRef([])

  useEffect(() => {
    const n = tags.length
    const pts = tags.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = Math.PI * (3 - Math.sqrt(5)) * i
      return [Math.cos(t) * r, y, Math.sin(t) * r]
    })
    let ax = 0.0015
    let ay = 0.003
    let rotX = 0
    let rotY = 0
    let raf = 0
    let visible = false

    const draw = () => {
      rotX += ax
      rotY += ay
      const cx = Math.cos(rotX), sx = Math.sin(rotX), cy = Math.cos(rotY), sy = Math.sin(rotY)
      pts.forEach(([x, y, z], i) => {
        // rotate around Y then X
        const x1 = x * cy + z * sy
        const z1 = -x * sy + z * cy
        const y2 = y * cx - z1 * sx
        const z2 = y * sx + z1 * cx
        const scale = (z2 + 2) / 3
        const el = items.current[i]
        if (!el) return
        el.style.transform = `translate3d(${x1 * radius}px, ${y2 * radius}px, 0) translate(-50%, -50%) scale(${scale})`
        el.style.opacity = String(0.35 + (z2 + 1) * 0.325)
        el.style.zIndex = String(Math.round(z2 * 100) + 100)
      })
      if (visible && !reduced) raf = requestAnimationFrame(draw)
    }

    const onMove = (e) => {
      const r = box.current.getBoundingClientRect()
      ay = ((e.clientX - r.left) / r.width - 0.5) * 0.02
      ax = -((e.clientY - r.top) / r.height - 0.5) * 0.02
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(draw)
    })
    io.observe(box.current)
    box.current.addEventListener('pointermove', onMove)
    draw()
    const node = box.current
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      node.removeEventListener('pointermove', onMove)
    }
  }, [tags, radius, reduced])

  return (
    <div ref={box} className="relative aspect-square w-full max-w-[520px]" data-cursor="drag" aria-label="Technologies I use" role="list">
      <div className="absolute left-1/2 top-1/2">
        {tags.map((t, i) => (
          <span
            key={t}
            role="listitem"
            ref={(el) => (items.current[i] = el)}
            className={`absolute whitespace-nowrap font-mono text-sm font-medium md:text-lg ${i % 5 === 0 ? 'text-pink' : i % 2 ? 'text-lime' : 'text-ink'}`}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
