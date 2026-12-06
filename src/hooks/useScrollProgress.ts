import { useEffect, useState } from 'react'

export interface ScrollState {
  scrolledFar: boolean // 回頂按鈕的顯示條件
}

// 以 rAF 節流，每幀最多量一次
export function useScrollProgress(): ScrollState {
  const [scrolledFar, setScrolledFar] = useState(false)

  useEffect(() => {
    let raf = 0

    const measure = () => {
      raf = 0
      const y = window.scrollY || document.documentElement.scrollTop || 0
      const next = y > window.innerHeight * 0.9
      setScrolledFar((prev) => (prev === next ? prev : next))
    }

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return { scrolledFar }
}
