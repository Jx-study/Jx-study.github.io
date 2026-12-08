import type { ReactNode } from 'react'
import Icon, { type IconName } from '@/components/ui/Icon'
import s from './SectionHeader.module.scss'

interface SectionHeaderProps {
  eyebrow?: string
  title: ReactNode
  hand?: boolean // eyebrow 改手寫體，僅 MOVE / EXPLORE 用
  link?: { label: string; href: string; icon: IconName } // 箭頭由元件加，label 只寫文字
  intro?: string
}

export default function SectionHeader({ eyebrow, title, hand, link, intro }: SectionHeaderProps) {
  return (
    <header className={s.header}>
      <div className={s.top}>
        <div>
          {eyebrow && (
            <p className={`${s.eyebrow} ${hand ? s.hand : s.mono}`}>{eyebrow}</p>
          )}
          <h2 className={s.title}>{title}</h2>
        </div>
        {link && (
          <a className={s.link} href={link.href}>
            <Icon name={link.icon} />
            {link.label}
            <Icon name="next" />
          </a>
        )}
      </div>
      {intro && <p className={s.intro}>{intro}</p>}
    </header>
  )
}
