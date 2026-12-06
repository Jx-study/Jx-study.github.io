import { useEffect, useRef } from 'react'

// 高於這條線視為首屏，直接顯示免閃爍
const ABOVE_FOLD_RATIO = 0.92
// observer 沒觸發時強制顯示，免內容永久隱形
const SAFETY_MS = 900

function show(el: HTMLElement) {
  el.dataset.revealed = 'true'
}

// 接管容器內所有 [data-reveal]，deps 變動時整組重建
export function useReveal(deps: unknown = null) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!els.length) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach(show)
      return
    }

    const armed: HTMLElement[] = []
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * ABOVE_FOLD_RATIO) {
        show(el)
      } else {
        el.dataset.revealed = 'false'
        armed.push(el)
      }
    })
    if (!armed.length) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          io.unobserve(el)
          const delay = Number(el.dataset.revealDelay ?? 0)
          window.setTimeout(() => show(el), delay)
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )
    armed.forEach((el) => io.observe(el))

    const safety = window.setTimeout(() => {
      armed.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) show(el)
      })
    }, SAFETY_MS)

    return () => {
      io.disconnect()
      window.clearTimeout(safety)
    }
  }, [deps])

  return rootRef
}
