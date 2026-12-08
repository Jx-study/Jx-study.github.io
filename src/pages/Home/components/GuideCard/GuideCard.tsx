import type { ReactNode } from 'react'
import Icon, { type IconName } from '@/components/ui/Icon'
import s from './GuideCard.module.scss'

interface GuideCardProps {
  href: string
  eyebrow: string
  title: string
  text?: string
  linkLabel: string
  linkIcon: IconName // 連結文字前的圖示
  children?: ReactNode // 預告內容：數據或相片
}

// 首頁導引欄，連結只包底部文字，靠 ::after 撐滿整欄
export default function GuideCard({ href, eyebrow, title, text, linkLabel, linkIcon, children }: GuideCardProps) {
  return (
    <article className={s.guide}>
      <p className={s.eyebrow}>{eyebrow}</p>
      <h2 className={s.title}>{title}</h2>
      {text && <p className={s.text}>{text}</p>}
      {children}
      <a className={s.link} href={href}>
        <Icon name={linkIcon} />
        {linkLabel}
        <Icon name="next" />
      </a>
    </article>
  )
}
