/**
 * quality.js — decides how much motion and 3D the visitor gets.
 *
 * Motion (GSAP, Lenis, pinning) is off only when the system asks for reduced
 * motion. Visitors can still opt in with the "motion" button in the nav (or
 * ?motion=on), which is remembered in localStorage. The same rule runs in the
 * inline script in index.html, which sets html.reduce-motion before paint.
 *
 * 3D quality:
 *   'off'  : no motion, or no WebGL (hardware acceleration off). Animations
 *            still run without WebGL; only the 3D layer is replaced.
 *   'low'  : phones, small screens, few CPU cores or little memory.
 *   'high' : everything else.
 */
export function systemPrefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** 'on' | 'off' | null: the visitor's own choice, if any. */
export function motionOverride() {
  try {
    return localStorage.getItem('motion')
  } catch {
    return null
  }
}

export function motionEnabled() {
  const o = motionOverride()
  if (o === 'on') return true
  if (o === 'off') return false
  return !systemPrefersReducedMotion()
}

/** Save the visitor's choice and reload so every animation is set up cleanly. */
export function setMotion(on) {
  try {
    localStorage.setItem('motion', on ? 'on' : 'off')
  } catch {
    /* private mode: the reload still applies the default */
  }
  location.reload()
}

export function hasWebGL() {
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
  if (!motionEnabled() || !hasWebGL()) return 'off'
  const cores = navigator.hardwareConcurrency || 4
  const mem = navigator.deviceMemory || 8
  if (isMobile() || cores <= 4 || mem <= 4) return 'low'
  return 'high'
}
