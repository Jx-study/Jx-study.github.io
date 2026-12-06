import type { ReactNode } from 'react'
import s from './MetaRow.module.scss'

interface MetaRowProps {
  label: string
  children: ReactNode
  as?: 'div' | 'dl-pair' // dl-pair 輸出 dt/dd，須放在 <dl> 內
}

// Hero 事實列與詳情頁 metadata 共用，只差語意標籤
export default function MetaRow({ label, children, as = 'div' }: MetaRowProps) {
  if (as === 'dl-pair') {
    return (
      <div className={s.row}>
        <dt className={s.label}>{label}</dt>
        <dd className={s.value}>{children}</dd>
      </div>
    )
  }

  return (
    <div className={s.row}>
      <span className={s.label}>{label}</span>
      <span className={s.value}>{children}</span>
    </div>
  )
}
