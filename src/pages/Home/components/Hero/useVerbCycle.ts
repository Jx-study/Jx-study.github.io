import { useEffect, useState } from 'react'
import type { RefObject } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const INTERVAL_MS = 3500 // 換詞間隔
const VISIBLE_RATIO = 0.05 // 露出此比例才算在視窗內

// 動詞輪播的共用 index，三行共用才同步
// 只在可見、未 hover、焦點不在內時計時，恢復後重計整個間隔
// reduced-motion 停在第一組
// ref 為觀察可見性與互動的容器，length 為每行詞數
export function useVerbCycle(ref: RefObject<HTMLElement | null>, length: number): number {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || length < 2) return

    let timer = 0
    // 不支援 IntersectionObserver 時當作一直可見
    let visible = !('IntersectionObserver' in window)
    let hovered = false
    let focused = false

    const sync = () => {
      const shouldRun = visible && !hovered && !focused
      if (shouldRun && !timer) {
        timer = window.setInterval(() => setIndex((i) => (i + 1) % length), INTERVAL_MS)
      } else if (!shouldRun && timer) {
        window.clearInterval(timer)
        timer = 0
      }
    }

    const onEnter = () => {
      hovered = true
      sync()
    }
    const onLeave = () => {
      hovered = false
      sync()
    }
    const onFocusIn = () => {
      focused = true
      sync()
    }
    // 焦點在內部移動也會 focusout，要看是否真的離開
    const onFocusOut = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null)
      sync()
    }

    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('focusin', onFocusIn)
    el.addEventListener('focusout', onFocusOut)

    let io: IntersectionObserver | null = null
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting
          sync()
        },
        { threshold: VISIBLE_RATIO },
      )
      io.observe(el)
    } else {
      sync()
    }

    return () => {
      io?.disconnect()
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('focusin', onFocusIn)
      el.removeEventListener('focusout', onFocusOut)
      if (timer) window.clearInterval(timer)
    }
  }, [ref, reduced, length])

  return index
}
