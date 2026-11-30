/**
 * Scene.jsx — the fixed WebGL layer behind the page.
 * Lazy-loaded (Three.js is its own chunk). Caps the pixel ratio, lowers the
 * particle count on low-end devices, and stops rendering when the tab is
 * hidden or the footer covers the canvas.
 */
import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Particles from './Particles'
import Background from './Background'
import CameraRig from './CameraRig'
import { scrollState } from '../lib/store'

export default function Scene({ quality, mobile }) {
  const low = quality === 'low'
  const [active, setActive] = useState(true)

  useEffect(() => {
    const update = () => setActive(!document.hidden && scrollState.sceneVisible)
    document.addEventListener('visibilitychange', update)
    window.addEventListener('scene-visibility', update)
    return () => {
      document.removeEventListener('visibilitychange', update)
      window.removeEventListener('scene-visibility', update)
    }
  }, [])

  return (
    <div className="scene-layer" aria-hidden="true">
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={low ? [1, 1.25] : [1, 1.75]}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        camera={{ fov: 45, near: 0.1, far: 60, position: [0, 0, 8] }}
      >
        <Background />
        <CameraRig mobile={mobile} />
        <Particles count={low ? 3500 : 9000} mobile={mobile} />
      </Canvas>
    </div>
  )
}
