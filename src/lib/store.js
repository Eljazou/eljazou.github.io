/**
 * store.js — a tiny mutable store shared by the DOM (GSAP/ScrollTrigger)
 * and the WebGL scene (read every frame in useFrame).
 * Plain objects avoid React re-renders on every scroll tick.
 */
export const scrollState = {
  /** Continuous section index: 0 hero, 1 about, 2 skills, 3 projects, 4 experience, 5 contact. */
  stage: 0,
  /** Global page progress 0..1. */
  progress: 0,
  /** Lenis velocity, used for motion blur-like stretching in the shaders. */
  velocity: 0,
  /** Normalised pointer, -1..1. */
  mouse: { x: 0, y: 0 },
  /** 0 = before intro, 1 = intro finished (particles assemble). */
  intro: 0,
  /** False while the footer covers the canvas: the render loop pauses. */
  sceneVisible: true,
  theme: 'dark',
}

export const STAGES = ['hero', 'about', 'skills', 'projects', 'experience', 'contact']
