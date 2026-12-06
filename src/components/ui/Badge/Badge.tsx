import type { ReactNode } from 'react'
import s from './Badge.module.scss'

// solo、team、role 為分類，stack 為描述，meta 純文字
export type BadgeVariant = 'solo' | 'team' | 'role' | 'stack' | 'meta'

interface BadgeProps {
  variant: BadgeVariant
  children: ReactNode
  title?: string // hover 說明，solo/team 用來解釋判準
}

// 專案屬性標籤，改外觀只動 Badge.module.scss
// 排列順序：solo 或 team，接「負責」+ role，最後 stack
// duties 未填時 team 後面不接 role
// stack 逐項 map 成多個 Badge，不 join 成一串
export default function Badge({ variant, children, title }: BadgeProps) {
  return (
    <span className={`${s.badge} ${s[variant]}`} title={title}>
      {children}
    </span>
  )
}
