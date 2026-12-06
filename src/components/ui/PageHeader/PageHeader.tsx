import s from './PageHeader.module.scss'

interface PageHeaderProps {
  kicker: string // 等寬字小標，如 BUILD / PROJECTS · 05
  title: string
  intro?: string // 右欄說明
  hand?: string // kicker 上方的手寫 eyebrow，僅 MOVE / EXPLORE 傳
  narrow?: boolean // 容器較窄的頁面一律單欄
  rule?: boolean // 下方列表自帶頂線時傳 false，免雙線
}

// 內頁頁首，BUILD / MOVE / EXPLORE / NOTES 共用
export default function PageHeader({ kicker, title, intro, hand, narrow, rule = true }: PageHeaderProps) {
  return (
    <header className={[s.header, narrow && s.narrow, rule && s.ruled].filter(Boolean).join(' ')}>
      <div>
        {hand && <p className={s.hand}>{hand}</p>}
        <p className={s.kicker}>{kicker}</p>
        <h1 className={s.title}>{title}</h1>
      </div>
      {intro && <p className={s.intro}>{intro}</p>}
    </header>
  )
}
