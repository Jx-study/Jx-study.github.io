import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Footprints, LayoutGrid, Maximize2, Menu, Mountain, NotebookPen, X } from 'lucide-react'
import s from './Icon.module.scss'

// 語意名稱對應圖示，換圖示只改這張表
const ICONS = {
  next: ArrowRight,
  back: ArrowLeft,
  prev: ArrowLeft,
  top: ArrowUp,
  external: ArrowUpRight,
  close: X,
  menu: Menu,
  zoom: Maximize2,
  grid: LayoutGrid,
  training: Footprints,
  outdoor: Mountain,
  notes: NotebookPen,
} as const

export type IconName = keyof typeof ICONS

interface IconProps {
  name: IconName
  size?: number // px，略大於旁邊的等寬字才不顯小
  className?: string
}

// 不設顏色，stroke 走 currentColor 跟隨文字色
// 一律 aria-hidden，純圖示按鈕由呼叫端給 aria-label
export default function Icon({ name, size = 14, className }: IconProps) {
  const Glyph = ICONS[name]

  return (
    <Glyph
      className={`${s.icon} ${className ?? ''}`}
      size={size}
      strokeWidth={1.5}
      aria-hidden="true"
      focusable="false"
    />
  )
}
