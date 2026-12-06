import { useEffect, useMemo, useRef } from 'react'
import type { CSSProperties } from 'react'
import type { Route } from '@/types'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import s from './RouteBackground.module.scss'

const COLS = 12
const ROWS = 5
const CELL = 120 // viewBox 單位
const INSET = 22 // 格內留白
const TINT_RATIO = 0.22 // 帶色格比例
const WAVE_MS = 55 // 進場波浪每隔一格的延遲
const LIT_EVERY_MS = 650
const LIT_MS = 2700 // 比 CSS 亮線時長多一點緩衝

interface Cell {
  route: Route
  transform: string
  tinted: boolean
  delay: number
}

// 固定種子，每次載入排列一樣
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// 路線輪流洗牌填格，數量不夠就旋轉、鏡像重複用
function layout(routes: Route[]): Cell[] {
  const rand = seeded(20261003)
  const order: number[] = []
  while (order.length < COLS * ROWS) {
    const deck = routes.map((_, i) => i)
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      ;[deck[i], deck[j]] = [deck[j], deck[i]]
    }
    order.push(...deck)
  }

  const scale = (CELL - 2 * INSET) / 100
  return order.slice(0, COLS * ROWS).map((index, i) => {
    const col = i % COLS
    const row = Math.floor(i / COLS)
    const rotate = Math.floor(rand() * 4) * 90
    const flip = rand() < 0.5 ? -1 : 1
    return {
      route: routes[index],
      transform: `translate(${col * CELL + CELL / 2} ${row * CELL + CELL / 2}) scale(${scale}) rotate(${rotate}) scale(${flip} 1) translate(-50 -50)`,
      tinted: rand() < TINT_RATIO,
      delay: (col + row) * WAVE_MS + Math.floor(rand() * 80),
    }
  })
}

interface RouteBackgroundProps {
  routes: Route[]
}

// MOVE 頁首的路線格紋：進場依對角線畫出，之後隨機一格有亮線跑過
export default function RouteBackground({ routes }: RouteBackgroundProps) {
  const ref = useRef<SVGSVGElement>(null)
  const reduced = useReducedMotion()
  const cells = useMemo(() => layout(routes), [routes])

  // 只在頁首可見、分頁在前景時亮起
  useEffect(() => {
    const svg = ref.current
    if (!svg || reduced) return

    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(svg)

    const timers = new Set<number>()
    const interval = window.setInterval(() => {
      if (!visible || document.hidden) return
      const cell = svg.children[Math.floor(Math.random() * svg.children.length)]
      // 先移除再強制 reflow，同一格才能重播
      cell.classList.remove(s.lit)
      void cell.getBoundingClientRect()
      cell.classList.add(s.lit)
      const t = window.setTimeout(() => {
        cell.classList.remove(s.lit)
        timers.delete(t)
      }, LIT_MS)
      timers.add(t)
    }, LIT_EVERY_MS)

    return () => {
      io.disconnect()
      window.clearInterval(interval)
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [reduced])

  return (
    <svg
      ref={ref}
      className={s.bg}
      viewBox={`0 0 ${COLS * CELL} ${ROWS * CELL}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {cells.map((cell, i) => (
        <g
          key={i}
          className={[s.cell, s[cell.route.type], cell.tinted && s.tinted].filter(Boolean).join(' ')}
          style={{ '--delay': `${cell.delay}ms` } as CSSProperties}
        >
          <g transform={cell.transform}>
            <path className={s.base} pathLength={1} d={cell.route.d} />
            <path className={s.comet} pathLength={1} d={cell.route.d} />
          </g>
        </g>
      ))}
    </svg>
  )
}
