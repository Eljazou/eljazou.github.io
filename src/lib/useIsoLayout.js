import { useEffect, useState } from 'react'

/** True on touch / small screens. Updates on resize. */
export function useIsMobile() {
  const q = '(max-width: 767px), (pointer: coarse)'
  const [m, setM] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return m
}
