import { useEffect, useRef, useState } from 'react'
import type { RoutePage } from '@/hooks/useHashRoute'
import type { ThemeState } from '@/hooks/useTheme'
import { hrefFor } from '@/config/nav'
import type { NavItem } from '@/config/nav'
import Icon from '@/components/ui/Icon'
import ThemeToggle from '@/components/layout/ThemeToggle'
import LanguageToggle from '@/components/layout/LanguageToggle'
import { useUi } from '@/i18n/useLocale'
import s from './Nav.module.scss'

interface NavProps {
  items: NavItem[] // App 已依 config/nav 的 requires 過濾
  current: RoutePage // NotFound 時沒有任何一項標 aria-current
  theme: ThemeState // App 持有，全站只有一份
}

// 手機寬度收成 hamburger，連結與主題切換放進下拉選單
// 開關記成打開時的頁面，換頁即關閉
export default function Nav({ items, current, theme }: NavProps) {
  const ui = useUi()
  const [openOn, setOpenOn] = useState<RoutePage | null>(null)
  const open = openOn === current
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const close = () => setOpenOn(null)

  useEffect(() => {
    if (!open) return

    // 捲動鎖定：樣式在 base.scss，只在手機寬度生效
    const root = document.documentElement
    root.dataset.menuOpen = 'true'
    // inert 在 commit 時已移除，可直接移入焦點
    menuRef.current?.querySelector<HTMLElement>('a, button')?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpenOn(null)
      buttonRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      delete root.dataset.menuOpen
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const renderLinks = (className: string) =>
    items.map((item) => (
      <a
        key={item.page}
        href={hrefFor(item.page)}
        className={className}
        aria-current={current === item.page ? 'page' : undefined}
        data-cursor-label={ui.nav[item.page].cursor}
        onClick={close}
      >
        <span className={s.linkLabel}>{item.label}</span>
        <span className={s.linkSub}>{ui.nav[item.page].sub}</span>
      </a>
    ))

  return (
    <nav className={s.nav} aria-label={ui.nav.primaryAria}>
      <div className={s.inner}>
        <a href={hrefFor('home')} className={s.brand} onClick={close}>
          JX<span>.</span>
        </a>
        <div className={s.spacer} />

        <div className={s.links}>
          {renderLinks(s.link)}
          <LanguageToggle />
          <ThemeToggle preference={theme.preference} setThemePreference={theme.setThemePreference} />
        </div>

        <button
          ref={buttonRef}
          type="button"
          className={s.menuButton}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? ui.nav.menuClose : ui.nav.menuOpen}
          onClick={() => setOpenOn(open ? null : current)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>

      {/* 關閉時 inert，退出 Tab 序列與讀屏器 */}
      <div ref={menuRef} id="site-menu" className={s.menu} data-open={open} inert={!open}>
        <div className={s.menuLinks}>{renderLinks(s.menuLink)}</div>
        <div className={s.menuTheme}>
          <span className={s.menuThemeLabel}>{ui.nav.languageLabel}</span>
          <LanguageToggle />
        </div>
        <div className={s.menuTheme}>
          <span className={s.menuThemeLabel}>{ui.nav.themeLabel}</span>
          <ThemeToggle preference={theme.preference} setThemePreference={theme.setThemePreference} />
        </div>
      </div>

      {/* 點選單外就關 */}
      <div className={s.scrim} data-open={open} onClick={close} aria-hidden="true" />
    </nav>
  )
}
