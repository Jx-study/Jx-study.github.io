import s from './Skeleton.module.scss'

interface SkeletonProps {
  label?: string
}

// 載入中的斜紋底；沒有圖的長期佔位用 Placeholder
export default function Skeleton({ label }: SkeletonProps) {
  return (
    <div className={s.skeleton} aria-hidden="true">
      {label && <span className={s.label}>{label}</span>}
    </div>
  )
}
