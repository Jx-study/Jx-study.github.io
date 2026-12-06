import { useEffect, useState } from 'react'

export const PAGES = ['home', 'build', 'move', 'explore', 'notes'] as const
export type Page = (typeof PAGES)[number]

// 未知頁面交給 NotFound，不落回首頁
export const NOT_FOUND = 'notfound'
export type RoutePage = Page | typeof NOT_FOUND

export interface Route {
  page: RoutePage
  slug: string // 僅 build 頁有值
}

function parseHash(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0]
  const [first = '', second = ''] = raw.split('/')
  // 空 hash 與 #/ 是首頁
  if (first === '') return { page: 'home', slug: '' }
  if (!(PAGES as readonly string[]).includes(first)) return { page: NOT_FOUND, slug: '' }
  const page = first as Page
  return { page, slug: page === 'build' ? decodeURIComponent(second) : '' }
}

// 用 hash 路由，GitHub Pages 無 fallback
// 路由邏輯只在此檔與 routes.tsx
export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(parseHash)

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash()
      setRoute((prev) => {
        if (prev.page === next.page && prev.slug === next.slug) return prev
        // 換頁回頂端
        window.scrollTo({ top: 0, behavior: 'auto' })
        return next
      })
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}
