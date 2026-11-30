/**
 * Particles.jsx — the morphing point cloud.
 * One BufferGeometry holds six target shapes as attributes; the vertex shader
 * blends between them from `scrollState.stage`, so scrolling back up reverses it.
 */
import { useMemo, useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { buildShapes } from './shapes'
import { particlesVertex, particlesFragment } from './shaders'
import { scrollState } from '../lib/store'
import { palettes } from './palette'

/** Where the cloud sits for each stage (desktop). Text sits on the other side. */
// x is a fraction of the visible width at z = 0 (so layouts hold on any aspect ratio)
const OFFSETS_DESKTOP = [
  [0.27, 0.1, 0],   // hero: halo behind the photo
  [0.25, 0.6, 0],   // about: initials above the panels, right of the text
  [0.24, 0, 0],     // skills: globe around the tag sphere
  [0, 0, 0],        // projects: tunnel, centred
  [-0.26, 0, 0],    // experience: helix left of the timeline
  [0.25, 0.1, 0],   // contact: </> glowing behind the form
]
const OFFSETS_MOBILE = [
  [0, 0.9, -1], [0, 1.6, -2], [0, 0.6, -2], [0, 0, 0], [0, 0, -2.5], [0, 1.4, -2],
]

/** 1 = the shape spins, 0 = it faces the camera (text, tunnel). */
const SPIN = [1, 0, 1, 0, 1, 0]

const tmp = new THREE.Vector3()

export default function Particles({ count, mobile }) {
  const group = useRef()
  const mat = useRef()
  const { size } = useThree()

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const shapes = buildShapes(count)
    g.setAttribute('position', new THREE.BufferAttribute(shapes[0].slice(), 3))
    shapes.forEach((s, i) => g.setAttribute(`aP${i}`, new THREE.BufferAttribute(s, 3)))
    const rand = new Float32Array(count * 4)
    for (let i = 0; i < rand.length; i++) rand[i] = Math.random()
    g.setAttribute('aRand', new THREE.BufferAttribute(rand, 4))
    // positions are computed in the shader, so give the culling sphere generous bounds
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30)
    return g
  }, [count])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uStage: { value: 0 },
      uIntro: { value: 0 },
      uSize: { value: mobile ? 34 : 42 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uVelocity: { value: 0 },
      uMouse: { value: new THREE.Vector2(9, 9) },
      uAspect: { value: 1 },
      uColorA: { value: palettes.dark.a.clone() },
      uColorB: { value: palettes.dark.b.clone() },
      uOpacity: { value: mobile ? 0.6 : 0.9 },
    }),
    [mobile],
  )

  useEffect(() => () => geometry.dispose(), [geometry])

  const smooth = useRef({ stage: 0, rot: 0 })

  useFrame((state, dt) => {
    const u = mat.current.uniforms
    const s = smooth.current
    const d = Math.min(dt, 0.05)
    // extra damping on top of Lenis keeps the morph silky on trackpads
    s.stage = THREE.MathUtils.damp(s.stage, scrollState.stage, 5, d)
    u.uTime.value += d
    u.uStage.value = s.stage
    u.uIntro.value = THREE.MathUtils.damp(u.uIntro.value, scrollState.intro, 1.6, d)
    u.uVelocity.value = scrollState.velocity
    u.uAspect.value = size.width / size.height
    u.uMouse.value.lerp(tmp.set(scrollState.mouse.x, scrollState.mouse.y, 0), 0.12)

    // theme colours and blending
    const p = palettes[scrollState.theme]
    u.uColorA.value.lerp(p.a, 0.08)
    u.uColorB.value.lerp(p.b, 0.08)
    const blending = p.additive ? THREE.AdditiveBlending : THREE.NormalBlending
    if (mat.current.blending !== blending) {
      mat.current.blending = blending
      mat.current.needsUpdate = true
    }

    // position: blend between per-stage offsets, scaled to the viewport width
    const offs = mobile ? OFFSETS_MOBILE : OFFSETS_DESKTOP
    const i0 = Math.min(Math.floor(s.stage), 5)
    const i1 = Math.min(i0 + 1, 5)
    const f = THREE.MathUtils.smootherstep(s.stage - i0, 0, 1)
    // visible width at z = 0 from the default camera distance (8, fov 45)
    const width = mobile ? 1 : 6.627 * (size.width / size.height)
    group.current.position.set(
      THREE.MathUtils.lerp(offs[i0][0], offs[i1][0], f) * width,
      THREE.MathUtils.lerp(offs[i0][1], offs[i1][1], f),
      THREE.MathUtils.lerp(offs[i0][2], offs[i1][2], f),
    )

    // rotation: round shapes spin (idle + scroll); text shapes and the tunnel
    // unwind to face the camera, with a gentle sway, so they stay readable
    s.rot += d * 0.12
    const spinW = THREE.MathUtils.lerp(SPIN[i0], SPIN[i1], f)
    const inTunnel = Math.max(0, 1 - Math.abs(s.stage - 3))
    const sway = Math.sin(u.uTime.value * 0.5) * 0.22 * (1 - spinW) * (1 - inTunnel)
    group.current.rotation.y = (s.rot + s.stage * 1.3) * spinW + sway + scrollState.mouse.x * 0.15
    group.current.rotation.x = scrollState.mouse.y * -0.1 * (1 - inTunnel)
    group.current.rotation.z = inTunnel * s.rot * 0.6
  })

  return (
    <group ref={group}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={mat}
          vertexShader={particlesVertex}
          fragmentShader={particlesFragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
