import type { Page } from '@/hooks/useHashRoute'
import type { CountKey } from '@/data'

export interface NavItem {
  page: Page
  label: string // 主標，等寬大寫，不翻譯
  // 依賴的計數，為 0 時 App 從 Nav 與 Footer 濾掉
  requires?: CountKey
}

// 子標籤、CursorLabel、404 說明在 i18n 的 ui.nav
// Nav 與 Footer 共用的導覽來源
// 新增頁面同步改 PAGES 與 routes.tsx
export const NAV_ITEMS: NavItem[] = [
  { page: 'build', label: 'BUILD' },
  { page: 'move', label: 'MOVE' },
  { page: 'explore', label: 'EXPLORE', requires: 'explore' },
  { page: 'notes', label: 'NOTES', requires: 'notes' },
]

// 首頁在 Nav 由 brand 承擔，只有 Footer 列出
export const HOME_ITEM: NavItem = { page: 'home', label: 'HOME' }

export const FOOTER_ITEMS: NavItem[] = [HOME_ITEM, ...NAV_ITEMS]

// 頁面對應的 hash 連結
export const hrefFor = (page: Page) => (page === 'home' ? '#/' : `#/${page}`)
