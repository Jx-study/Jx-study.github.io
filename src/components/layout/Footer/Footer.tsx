import type { ContactLink } from '@/types'
import { hrefFor } from '@/config/nav'
import type { NavItem } from '@/config/nav'
import Icon from '@/components/ui/Icon'
import { useUi } from '@/i18n/useLocale'
import s from './Footer.module.scss'

interface FooterProps {
  items: NavItem[] // App 已依 config/nav 的 requires 過濾
  headline: string
  contact: ContactLink[]
  name: string // 署名，App 從 profile 組好
}

const isExternal = (href: string) => href.startsWith('http')

// href 為空或 '#' 的聯絡方式不列
const hasTarget = (item: ContactLink) => {
  const href = item.href.trim()
  return href !== '' && href !== '#'
}

export default function Footer({ items, headline, contact, name }: FooterProps) {
  const ui = useUi()

  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.top}>
          <p className={s.headline}>{headline}</p>
          <div className={s.contact}>
            {contact.filter(hasTarget).map((item) => {
              const external = isExternal(item.href)
              return (
                <a
                  key={item.label}
                  className={s.contactRow}
                  href={item.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                >
                  <span className={s.contactLabel}>{item.label}</span>
                  <span className={s.contactValue}>
                    {item.value}
                    {external && <Icon name="external" size={12} />}
                  </span>
                </a>
              )
            })}
          </div>
        </div>

        <div className={s.base}>
          <nav className={s.nav} aria-label={ui.nav.footerAria}>
            {items.map((item) => (
              <a key={item.page} className={s.navLink} href={hrefFor(item.page)}>
                {item.label}
              </a>
            ))}
          </nav>
          <p className={s.name}>{name}</p>
        </div>
      </div>
    </footer>
  )
}
