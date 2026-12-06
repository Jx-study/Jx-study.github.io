// 載入 JSON、標型別、算衍生值，不寫死內容
// 頁面用 useContent() 取資料再傳 props
import type {
  ExploreEntry,
  MoveData,
  Note,
  Profile,
  Project,
  Route,
  StatItem,
} from '@/types'
import type { Locale } from '@/i18n/locale'

import zhProfile from './zh/profile.json'
import zhProjects from './zh/projects.json'
import zhMove from './zh/move.json'
import zhExplore from './zh/explore.json'
import zhNotes from './zh/notes.json'
import enProfile from './en/profile.json'
import enProjects from './en/projects.json'
import enMove from './en/move.json'
import enExplore from './en/explore.json'
import enNotes from './en/notes.json'
import routesData from './routes.json'

// 佔位值樣式（TBD、XX km、待補等）
const PLACEHOLDER_VALUE = /^(TBD|[X]+(\s|$)|--|—|待補)/i

// 空字串與佔位值都算未填
export const isFilledText = (value: string) => {
  const text = value.trim()
  return text !== '' && !PLACEHOLDER_VALUE.test(text)
}

export const isFilled = (stat: StatItem) => isFilledText(stat.value)

export const MOVE_HOME_STATS_MAX = 4
export const NOTES_HOME_MAX = 2

interface RawContent {
  profile: Profile
  projects: Project[]
  move: MoveData
  explore: ExploreEntry[]
  notes: Note[]
}

// 單一語言的資料加衍生值，JSON 只存事實
function buildContent({ profile, projects, move, explore, notes }: RawContent) {
  return {
    profile,
    projects,
    move,
    explore,
    notes,

    // 首頁精選
    featuredProjects: projects.filter((p) => p.featured),
    featuredNotes: notes.slice(0, NOTES_HOME_MAX),

    // 詳情頁查表
    projectBySlug: new Map(projects.map((p) => [p.slug, p])),

    // 畫面上的計數一律由此推導
    // explore 只算有照片的筆數，佔位項目不算去過
    counts: {
      projects: projects.length,
      explore: explore.filter((entry) => entry.image !== null).length,
      notes: notes.length,
      moveGroups: move.groups.length,
    },

    // 首頁 MOVE 摘要：featured 且已填值的項目
    // 全部未填時為空陣列，呼叫端改渲染待補提示
    featuredStats: move.groups
      .flatMap((group) => group.items)
      .filter((item) => item.featured && isFilled(item))
      .slice(0, MOVE_HOME_STATS_MAX),
  }
}

export type Content = ReturnType<typeof buildContent>

// 翻譯直接改 data/en
export const contentByLocale: Record<Locale, Content> = {
  zh: buildContent({
    profile: zhProfile as Profile,
    projects: zhProjects as Project[],
    move: zhMove as MoveData,
    explore: zhExplore as ExploreEntry[],
    notes: zhNotes as Note[],
  }),
  en: buildContent({
    profile: enProfile as Profile,
    projects: enProjects as Project[],
    move: enMove as MoveData,
    explore: enExplore as ExploreEntry[],
    notes: enNotes as Note[],
  }),
}

// 路線形狀不分語言
export const routes = routesData.routes as Route[]

// config/nav.ts 用它標示頁面依賴哪個計數
export type CountKey = keyof Content['counts']

// 列表編號（0 -> "01"）
export const displayIndex = (i: number) => String(i + 1).padStart(2, '0')

// 同組進場動畫的錯開延遲
export const REVEAL_STEP_MS = 60
export const revealDelay = (i: number) => i * REVEAL_STEP_MS
