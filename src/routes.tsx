import { NOT_FOUND } from '@/hooks/useHashRoute'
import type { Route } from '@/hooks/useHashRoute'
import type { Ui } from '@/i18n/ui.zh'
import Home from '@/pages/Home'
import Build from '@/pages/Build'
import ProjectDetail from '@/pages/ProjectDetail'
import Move from '@/pages/Move'
import Explore from '@/pages/Explore'
import Notes from '@/pages/Notes'
import NotFound from '@/pages/NotFound'

// 路由表（{page, slug} -> 頁面元件）
// 新增頁面時改這裡與 NAV_ITEMS
export function renderRoute({ page, slug }: Route, hasProject: (slug: string) => boolean) {
  switch (page) {
    case 'build':
      // 查不到 slug 視為不存在，不落回列表
      if (slug) return hasProject(slug) ? <ProjectDetail slug={slug} /> : <NotFound />
      return <Build />
    case 'move':
      return <Move />
    case 'explore':
      return <Explore />
    case 'notes':
      return <Notes />
    case 'home':
      return <Home />
    case NOT_FOUND:
      return <NotFound />
    default: {
      // 漏寫 case 時在此報型別錯誤
      const unhandled: never = page
      return unhandled
    }
  }
}

// 讓 reveal 在換頁時重建的 key
export function routeKey({ page, slug }: Route) {
  return `${page}/${slug}`
}

// 分頁標題的頁面部分，首頁回 null 只用站名
export function routeTitle({ page, slug }: Route, ui: Ui, projectName: (slug: string) => string | undefined) {
  if (page === 'home') return null
  if (page === NOT_FOUND) return ui.notFound.title
  if (page === 'build' && slug) return projectName(slug) ?? ui.notFound.title
  return ui.nav[page].caption
}
