import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import BackToTop from '@/components/layout/BackToTop'
import CursorLabel from '@/components/layout/CursorLabel'
import { useHashRoute } from '@/hooks/useHashRoute'
import { useTheme } from '@/hooks/useTheme'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useReveal } from '@/hooks/useReveal'
import { useRouteTransition } from '@/hooks/useRouteTransition'
import { renderRoute, routeKey, routeTitle } from '@/routes'
import { FOOTER_ITEMS, NAV_ITEMS } from '@/config/nav'
import type { NavItem } from '@/config/nav'
import { useLocale } from '@/i18n/useLocale'
import s from './App.module.scss'

// 殼層：Nav、路由出口、Footer 與全域行為，不放頁面內容
export default function App() {
  const route = useHashRoute()
  const { ui, content } = useLocale()
  const { counts, profile, projectBySlug } = content

  // 依賴的計數為 0 的頁面不列入導覽，網址仍可進入
  const isListed = (item: NavItem) => !item.requires || counts[item.requires] > 0
  const navItems = NAV_ITEMS.filter(isListed)
  const footerItems = FOOTER_ITEMS.filter(isListed)

  // 只在這裡呼叫一次再往下傳，多處呼叫會各持一份 state
  const theme = useTheme()
  const { scrolledFar } = useScrollProgress()

  const key = routeKey(route)
  // 換頁先淡出再換內容淡入，reduced-motion 時直接切換
  const { displayKey, displayContent, ref: fadeRef } = useRouteTransition(key, renderRoute(route, (slug) => projectBySlug.has(slug)))
  // 換頁時重建 observer 接管新頁面的 [data-reveal]
  const revealRef = useReveal(displayKey)

  const pageTitle = routeTitle(route, ui, (slug) => projectBySlug.get(slug)?.name)
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} · ${ui.meta.title}` : ui.meta.title
  }, [pageTitle, ui])

  // 換頁後焦點移到 main，讀屏從新內容開始念
  // 比對前一個 key，首次載入與 StrictMode 重跑都不搶焦點
  const focusedKey = useRef(displayKey)
  useEffect(() => {
    if (focusedKey.current === displayKey) return
    focusedKey.current = displayKey
    fadeRef.current?.focus({ preventScroll: true })
  }, [displayKey, fadeRef])

  // hash 路由會把 #main 當成路由，改為直接移焦點
  const skipToMain = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    fadeRef.current?.focus()
  }

  return (
    <>
      <a className="skip-link" href="#main" onClick={skipToMain}>
        {ui.skipLink}
      </a>
      <Nav items={navItems} current={route.page} theme={theme} />
      {/* main 不 remount，同一節點上轉場 */}
      {/* 內層 div 用 key 重建，重跑進場 */}
      {/* tabIndex={-1} 供 skip link 移焦點 */}
      <main id="main" ref={fadeRef} className={s.main} data-fading="false" tabIndex={-1}>
        <div ref={revealRef} key={displayKey}>
          {displayContent}
        </div>
      </main>
      <Footer
        items={footerItems}
        headline={profile.footerHeadline}
        contact={profile.contact}
        name={`${profile.name.zh}（${profile.name.nickname}）· ${profile.name.en}`}
      />
      <BackToTop visible={scrolledFar} />
      <CursorLabel />
    </>
  )
}
