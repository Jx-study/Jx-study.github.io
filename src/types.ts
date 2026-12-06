// 全站資料型別，內容來自 src/data/*.json

export type ProjectKind = 'SOLO' | 'TEAM'

export interface TeamInfo {
  label: string // 例如「團隊專案」
  role: string // 例如「主要開發者」
  size?: string // 例如「4 人」
  duties?: string[] // 負責的部分，未確認就不填
}

export interface Shot {
  src: string
  alt: string
  caption: string
}

export interface ProjectLink {
  label: string
  href: string
  primary?: boolean // 詳情頁在 tagline 下另列為主要連結，LINKS 列照樣列出
}

export interface ProjectSection {
  heading: string
  body: string
}

export interface Project {
  slug: string // 對應 #/build/<slug>
  name: string
  kind: ProjectKind
  featured: boolean // 出現在首頁精選
  tagline: string // 寫做什麼，不寫用什麼框架
  stack: string[]
  role: string
  timeline: string
  team: TeamInfo | null // 個人專案為 null
  links: ProjectLink[]
  shots: Shot[] // 無截圖時為空陣列，不填假路徑
  sections: ProjectSection[]
}

export interface HeroPhoto {
  src: string | null // null 時渲染 <Placeholder>
  alt: string // 兼作 Placeholder 的說明標籤
  width?: number // 原圖尺寸，給 <img> 先佔比例免 CLS
  height?: number
  caption?: string // 拍立得底邊短字，未填時顯示編號
  rotate: number // 白框歪斜角（deg）
  from: [number, number] // 入場位移 --fx / --fy（px）
  parallax: number // 視差係數（px），由內而外遞增製造深度
  hideAt?: 900 | 720 // 窄螢幕在此寬度以下隱藏
}

export interface StatItem {
  label: string
  value: string
  featured?: boolean // 首頁摘要候選，未填真實數值的會被 featuredStats 濾掉
}

export interface MoveGroup {
  title: string // Running / Cycling
  items: StatItem[]
}

export interface MoveData {
  eyebrow: string
  title: string
  intro: string
  groups: MoveGroup[]
  // 手寫便條
  note: { hand: string; body: string } | null
}

// MOVE 頁首背景的路線形狀，由 scripts/build-routes.mjs 從 GPX 產生
export interface Route {
  type: 'run' | 'ride'
  d: string // SVG path，座標正規化到 0–100
}

export interface ExploreEntry {
  title: string
  meta: string // 日期、地點等
  image: string | null
  alt: string
  rotate: number // 微歪斜角（deg），≤780px 歸零
}

export interface Note {
  date: string
  title: string
  href: string
}

export interface ContactLink {
  label: string
  value: string
  href: string
}

export interface Profile {
  // 中文、護照英文拼法（姓在前）、慣用英文名
  // 用在 footer 與 <title>，Hero 的姓名列由 facts 提供
  name: { zh: string; en: string; nickname: string }
  headline: string[] // Hero H1 每行的固定尾字
  verbs: string[][] // 每行輪播的動詞，與 headline 逐行對應
  intro: string // 佔位值時 Hero 不渲染
  facts: StatItem[]
  heroPhotos: HeroPhoto[] // 順序即 hero-1 ~ hero-6
  contact: ContactLink[]
  footerHeadline: string
}
