import { useEffect, useRef, useState } from 'react'
import s from './CursorLabel.module.scss'

// 元素加 data-cursor-label，hover 時在游標旁顯示該文字
// 需 hover 裝置、非 reduced-motion 才綁，條件變化即時重綁
export default function CursorLabel() {
  const ref = useRef<HTMLSpanElement>(null)
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    const hoverable = window.matchMedia('(hover: hover)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    let raf = 0
    let bound = false

    const onMove = (e: PointerEvent) => {
      const el = ref.current
      if (!el) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.translate = `${e.clientX + 18}px ${e.clientY + 18}px`
      })
    }

    const onOver = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.('[data-cursor-label]')
      const text = target?.getAttribute('data-cursor-label') ?? null
      setLabel(text)
      // pointerover 前未必有 pointermove，先定位免閃現在左上角
      if (text && ref.current) {
        ref.current.style.translate = `${e.clientX + 18}px ${e.clientY + 18}px`
      }
    }

    const onOut = (e: PointerEvent) => {
      const related = e.relatedTarget as HTMLElement | null
      if (related?.closest?.('[data-cursor-label]')) return
      setLabel(null)
    }

    const bind = () => {
      if (bound) return
      bound = true
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerover', onOver)
      window.addEventListener('pointerout', onOut)
    }

    const unbind = () => {
      if (!bound) return
      bound = false
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerout', onOut)
      setLabel(null)
    }

    const sync = () => {
      if (hoverable.matches && !reduced.matches) bind()
      else unbind()
    }

    sync()
    hoverable.addEventListener('change', sync)
    reduced.addEventListener('change', sync)

    return () => {
      hoverable.removeEventListener('change', sync)
      reduced.removeEventListener('change', sync)
      unbind()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <span ref={ref} className={s.label} data-visible={label !== null} aria-hidden="true">
      {label}
    </span>
  )
}
