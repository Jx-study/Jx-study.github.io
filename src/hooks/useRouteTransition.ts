import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { useReducedMotion } from './useReducedMotion'

// 淡出跑完才換內容
const FADE_MS = 160

// 換頁轉場，key 改變才觸發，不解析路由
// data-fading 直接寫 DOM，免一次 re-render
export function useRouteTransition<T>(key: string, content: T) {
  const [display, setDisplay] = useState({ key, content })
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)

  // reduced-motion 在渲染期直接換
  if (reducedMotion && key !== display.key) {
    setDisplay({ key, content })
  }

  // 先淡出，FADE_MS 後換內容再淡入
  useEffect(() => {
    if (reducedMotion || key === display.key) return

    ref.current?.setAttribute('data-fading', 'true')

    const t = window.setTimeout(() => {
      setDisplay({ key, content })
      ref.current?.setAttribute('data-fading', 'false')
    }, FADE_MS)

    return () => window.clearTimeout(t)
  }, [key, content, display.key, reducedMotion])

  return { displayKey: display.key, displayContent: display.content, ref: ref as RefObject<HTMLElement | null> }
}
