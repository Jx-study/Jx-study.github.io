import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import s from './Hero.module.scss'

const TAIL_DELAY_S = 0.34 // 變窄時等舊字母退場尾字才滑

interface CyclingVerbProps {
  words: string[]
  index: number // 三行共用，由 Hero 的 useVerbCycle 提供
}

// H1 單行的動詞輪播：動詞垂直逐字母換完，尾字再水平滑
// 整組詞留在 DOM，切 data-active
// 量現役詞寬度寫進 .line 的 --verb-w 給尾字定位
export default function CyclingVerb({ words, index }: CyclingVerbProps) {
  const active = words.length ? index % words.length : 0
  const activeRef = useRef<HTMLSpanElement>(null)
  // 首次掛載不算換詞，尾字直接就位
  const mounted = useRef(false)

  useLayoutEffect(() => {
    const el = activeRef.current
    if (!el) return

    const line = el.closest<HTMLElement>(`.${s.line}, .${s.lineMuted}`)
    // 變寬時尾字立刻讓位，免新字母壓到尾字；變窄才等舊字母退場
    const prevWidth = parseFloat(line?.style.getPropertyValue('--verb-w') ?? '') || 0
    const narrowing = el.offsetWidth < prevWidth
    line?.style.setProperty('--tail-delay', mounted.current && narrowing ? `${TAIL_DELAY_S}s` : '0s')
    mounted.current = true

    let cancelled = false
    const write = () => {
      if (!cancelled) line?.style.setProperty('--verb-w', `${el.offsetWidth}px`)
    }
    write()
    // 字型晚到或 clamp() 字級變動都會改寬度，兩者都要重量
    document.fonts.ready.then(write)

    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(write)
    ro?.observe(el)
    return () => {
      cancelled = true
      ro?.disconnect()
    }
  }, [active])

  return (
    <span className={s.verb}>
      {words.map((word, w) => (
        <span
          key={word}
          ref={w === active ? activeRef : undefined}
          className={s.word}
          data-active={w === active}
        >
          {[...word].map((ch, i) => (
            <span
              key={i} // 字母可能重複，只能用位置
              className={s.letter}
              // 字母位置給 CSS 推 delay
              style={{ '--i': i } as CSSProperties}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}
