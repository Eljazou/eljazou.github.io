/**
 * CameraRig.jsx — the scroll fly-through.
 * The camera travels along a Catmull-Rom spline, one control point per section,
 * and looks along a second spline. Progress comes from `scrollState.stage`.
 */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from '../lib/store'

const v = (x, y, z) => new THREE.Vector3(x, y, z)

export default function CameraRig({ mobile }) {
  const { path, look } = useMemo(() => {
    const z = mobile ? 1.25 : 1 // pull back on narrow screens
    return {
      path: new THREE.CatmullRomCurve3([
        v(0, 0, 8 * z),        // hero
        v(-0.6, 0.5, 7.4 * z), // about
        v(0.4, -0.3, 7.6 * z), // skills
        v(0, 0, 3.5),          // projects: inside the tunnel mouth
        v(0.5, 0.4, 7.8 * z),  // experience
        v(0, -0.2, 8.4 * z),   // contact
      ], false, 'catmullrom', 0.4),
      look: new THREE.CatmullRomCurve3([v(0, 0, 0), v(0.2, 0, 0), v(0, 0, 0), v(0, 0, -12), v(0, 0, 0), v(0, 0, 0)]),
    }
  }, [mobile])

  const s = useRef({ t: 0, target: new THREE.Vector3(), pos: new THREE.Vector3() })

  useFrame(({ camera }, dt) => {
    const st = s.current
    st.t = THREE.MathUtils.damp(st.t, scrollState.stage / 5, 4, Math.min(dt, 0.05))
    path.getPoint(st.t, st.pos)
    look.getPoint(st.t, st.target)
    // pointer parallax
    st.pos.x += scrollState.mouse.x * 0.35
    st.pos.y += scrollState.mouse.y * 0.25
    camera.position.lerp(st.pos, 0.2)
    camera.lookAt(st.target)
  })
  return null
}
