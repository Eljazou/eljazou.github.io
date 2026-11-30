/**
 * Background.jsx — full-screen GLSL plane: drifting gradient blobs,
 * a faint HUD grid, grain and vignette. Reacts to pointer and scroll.
 */
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { bgVertex, bgFragment } from './shaders'
import { scrollState } from '../lib/store'
import { palettes } from './palette'

export default function Background() {
  const mat = useRef()
  const { size } = useThree()
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uStage: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uRes: { value: new THREE.Vector2(1, 1) },
      uBase: { value: palettes.dark.base.clone() },
      uColorA: { value: palettes.dark.a.clone() },
      uColorB: { value: palettes.dark.b.clone() },
      uIntensity: { value: 1 },
    }),
    [],
  )

  useFrame((_, dt) => {
    const u = mat.current.uniforms
    const p = palettes[scrollState.theme]
    u.uTime.value += Math.min(dt, 0.05)
    u.uStage.value = THREE.MathUtils.damp(u.uStage.value, scrollState.stage, 3, dt)
    u.uMouse.value.lerp(new THREE.Vector2(scrollState.mouse.x, scrollState.mouse.y), 0.05)
    u.uRes.value.set(size.width, size.height)
    u.uBase.value.lerp(p.base, 0.1)
    u.uColorA.value.lerp(p.a, 0.1)
    u.uColorB.value.lerp(p.b, 0.1)
    u.uIntensity.value = THREE.MathUtils.lerp(u.uIntensity.value, p.intensity, 0.1)
  })

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={bgVertex} fragmentShader={bgFragment} uniforms={uniforms} depthWrite={false} depthTest={false} />
    </mesh>
  )
}
