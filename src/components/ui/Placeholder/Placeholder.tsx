import s from './Placeholder.module.scss'

interface PlaceholderProps {
  label?: string
  className?: string // 呼叫端控制圓角等外觀
}

// 這裡還沒有圖；載入中用 Skeleton
// 尺寸由外層容器決定，這裡只填滿
export default function Placeholder({ label, className }: PlaceholderProps) {
  return (
    <div className={`${s.placeholder} ${className ?? ''}`}>
      {label && <span className={s.label}>{label}</span>}
    </div>
  )
}
