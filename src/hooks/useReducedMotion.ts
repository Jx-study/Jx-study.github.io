import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

// 給 JS 端的效果用，純 CSS 動畫用 m.reduce-motion
// 訂閱 change，改系統設定免重新整理
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches,
  )

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const onChange = () => setReduced(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}
