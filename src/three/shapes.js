/**
 * shapes.js — target point clouds for the morphing particles.
 * Every function returns a Float32Array of `count * 3` positions, so the
 * vertex shader can blend between any two of them.
 *
 *   0 hero        noisy sphere
 *   1 about       initials "AE"
 *   2 skills      wireframe globe (latitude / longitude rings)
 *   3 projects    tunnel the camera flies through
 *   4 experience  double helix
 *   5 contact     code icon "</>"
 */

const TAU = Math.PI * 2

// Small seeded PRNG so the layout is identical on every load.
function rng(seed = 1) {
  let s = seed >>> 0
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
}

export function sphere(count, radius = 1.7) {
  const out = new Float32Array(count * 3)
  const r = rng(11)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const rad = Math.sqrt(1 - y * y)
    const th = golden * i
    const k = radius * (0.92 + r() * 0.16)
    out.set([Math.cos(th) * rad * k, y * k, Math.sin(th) * rad * k], i * 3)
  }
  return out
}

/**
 * Samples filled pixels of `text` drawn on a 2D canvas.
 * Uses the display font if it has loaded, else a heavy system font.
 */
export function textShape(count, text, { width = 4.6, depth = 0.35, font = 'Anton', seed = 3 } = {}) {
  const W = 512
  const H = 256
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d', { willReadFrequently: true })
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `200px "${font}", "Arial Black", Impact, sans-serif`
  ctx.fillText(text, W / 2, H / 2 + 8)
  const data = ctx.getImageData(0, 0, W, H).data
  const pts = []
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (data[(y * W + x) * 4 + 3] > 128) pts.push(x, y)

  const out = new Float32Array(count * 3)
  const r = rng(seed)
  const n = pts.length / 2 || 1
  // fit the glyphs' bounding box to `width` world units, centred
  let minX = W, maxX = 0, minY = H, maxY = 0
  for (let j = 0; j < pts.length; j += 2) {
    minX = Math.min(minX, pts[j]); maxX = Math.max(maxX, pts[j])
    minY = Math.min(minY, pts[j + 1]); maxY = Math.max(maxY, pts[j + 1])
  }
  const cx = (minX + maxX) / 2
  const cy = (minY + maxY) / 2
  const scale = width / Math.max(1, maxX - minX)
  for (let i = 0; i < count; i++) {
    const j = Math.floor(r() * n) * 2
    const x = (pts[j] - cx + (r() - 0.5) * 2) * scale
    const y = -(pts[j + 1] - cy + (r() - 0.5) * 2) * scale
    out.set([x, y, (r() - 0.5) * depth], i * 3)
  }
  return out
}

export function globe(count, radius = 1.75) {
  const out = new Float32Array(count * 3)
  const r = rng(7)
  const rings = 9
  for (let i = 0; i < count; i++) {
    const a = r() * TAU
    let x, y, z
    if (i % 2 === 0) {
      // latitude ring
      const lat = ((Math.floor(r() * rings) + 0.5) / rings - 0.5) * Math.PI
      x = Math.cos(lat) * Math.cos(a)
      z = Math.cos(lat) * Math.sin(a)
      y = Math.sin(lat)
    } else {
      // longitude ring
      const lon = (Math.floor(r() * rings) / rings) * Math.PI
      x = Math.cos(a) * Math.cos(lon)
      z = Math.cos(a) * Math.sin(lon)
      y = Math.sin(a)
    }
    const k = radius * (0.99 + r() * 0.02)
    out.set([x * k, y * k, z * k], i * 3)
  }
  return out
}

export function tunnel(count, radius = 3.4, length = 22) {
  const out = new Float32Array(count * 3)
  const r = rng(5)
  const rings = 26
  for (let i = 0; i < count; i++) {
    const a = r() * TAU
    // most points sit on rings, the rest stream along the walls
    const z = r() < 0.7 ? (Math.floor(r() * rings) / rings) * length : r() * length
    const k = radius * (0.96 + r() * 0.08)
    out.set([Math.cos(a) * k, Math.sin(a) * k, 4 - z], i * 3)
  }
  return out
}

export function helix(count, radius = 1.1, height = 6) {
  const out = new Float32Array(count * 3)
  const r = rng(9)
  for (let i = 0; i < count; i++) {
    const t = r()
    const a = t * TAU * 3
    const y = (t - 0.5) * height
    const kind = r()
    if (kind < 0.8) {
      const phase = kind < 0.4 ? 0 : Math.PI
      const j = (r() - 0.5) * 0.12
      out.set([Math.cos(a + phase) * (radius + j), y + j, Math.sin(a + phase) * (radius + j)], i * 3)
    } else {
      // rungs between the two strands
      const step = Math.round(t * 36) / 36
      const ra = step * TAU * 3
      const s = r() * 2 - 1
      out.set([Math.cos(ra) * radius * s, (step - 0.5) * height, Math.sin(ra) * radius * s], i * 3)
    }
  }
  return out
}

export function buildShapes(count) {
  return [
    sphere(count),
    textShape(count, 'AE', { width: 2.9, seed: 3 }),
    globe(count),
    tunnel(count),
    helix(count),
    textShape(count, '</>', { width: 4.4, font: 'JetBrains Mono Variable', seed: 4 }),
  ]
}
