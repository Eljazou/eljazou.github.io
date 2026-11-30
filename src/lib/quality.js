/**
 * quality.js — decides how much 3D the device gets.
 *   'off'  : prefers-reduced-motion, or no WebGL. Static fallback, no scroll effects.
 *   'low'  : phones, small screens, few CPU cores or little memory.
 *   'high' : everything else.
 */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export function isMobile() {
  return window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
}

export function getQuality() {
  if (prefersReducedMotion() || !hasWebGL()) return 'off'
  const cores = navigator.hardwareConcurrency || 4
  const mem = navigator.deviceMemory || 8
  if (isMobile() || cores <= 4 || mem <= 4) return 'low'
  return 'high'
}
