import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

// 露出此比例才綁滑鼠事件
const VISIBLE_RATIO = 0.05

// 游標位置歸一化成 -1~1 寫進 --px / --py
// 不回傳 state，免每次 pointermove 都 re-render
// 需 hover 裝置、非 reduced-motion、在視窗內才綁
export function usePointerParallax<T extends HTMLElement = HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const hoverable = window.matchMedia('(hover: hover)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    let raf = 0
    let x = 0
    let y = 0
    let bound = false

    const flush = () => {
      raf = 0
      el.style.setProperty('--px', x.toFixed(3))
      el.style.setProperty('--py', y.toFixed(3))
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(flush)
    }

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      if (!r.width || !r.height) return
      x = ((e.clientX - r.left) / r.width - 0.5) * 2
      y = ((e.clientY - r.top) / r.height - 0.5) * 2
      schedule()
    }

    const onLeave = () => {
      x = 0
      y = 0
      schedule()
    }

    const bind = () => {
      if (bound) return
      bound = true
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    }

    const unbind = () => {
      if (!bound) return
      bound = false
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      onLeave() // 歸零
    }

    let io: IntersectionObserver | null = null

    // 裝置條件不符就連 observer 都不建
    const arm = () => {
      if (!hoverable.matches || reduced.matches) return
      io = new IntersectionObserver(
        ([entry]) => (entry.isIntersecting ? bind() : unbind()),
        { threshold: VISIBLE_RATIO },
      )
      io.observe(el)
    }

    const disarm = () => {
      io?.disconnect()
      io = null
      unbind()
    }

    const onPrefChange = () => {
      disarm()
      arm()
    }

    arm()
    hoverable.addEventListener('change', onPrefChange)
    reduced.addEventListener('change', onPrefChange)

    return () => {
      hoverable.removeEventListener('change', onPrefChange)
      reduced.removeEventListener('change', onPrefChange)
      disarm()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return ref
}
