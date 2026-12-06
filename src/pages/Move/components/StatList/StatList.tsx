import type { MoveGroup } from '@/types'
import { isFilled } from '@/data'
import s from './StatList.module.scss'

interface StatListProps {
  group: MoveGroup
}

// MOVE 的數據列表，含未填的 TBD 項目
// 不套首頁的 featuredStats 過濾
export default function StatList({ group }: StatListProps) {
  return (
    <div className={s.group}>
      <h2 className={s.title}>{group.title}</h2>
      <dl className={s.items}>
        {group.items.map((item) => (
          <div className={s.item} key={item.label}>
            <dt className={s.label}>{item.label}</dt>
            {/* 未填項目用弱化色 */}
            <dd className={isFilled(item) ? s.value : `${s.value} ${s.pending}`}>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
