import { useCallback, useEffect, useState } from 'react'

// system 代表跟隨作業系統
export type ThemePreference = 'system' | 'light' | 'dark'
// 實際套用的主題
export type Theme = 'light' | 'dark'

export interface ThemeState {
  theme: Theme
  preference: ThemePreference
  setThemePreference: (p: ThemePreference) => void
  toggle: () => void // 切到與目前顯示相反的固定值
  cycle: () => void // 依 CYCLE 切到下一個偏好
}

const STORAGE_KEY = 'jx-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

const CYCLE: ThemePreference[] = ['light', 'dark', 'system']

function readStored(): ThemePreference {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v === 'light' || v === 'dark' || v === 'system') return v
  } catch {
    // 隱私模式會丟例外
  }
  return 'system'
}

// system 不存 key，沒有記錄即跟隨系統
function persist(pref: ThemePreference) {
  try {
    if (pref === 'system') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, pref)
  } catch {
    // 無法持久化不影響本次切換
  }
}

function apply(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.style.colorScheme = theme
}

// 持有 state，只能在 App 呼叫一次再往下傳
// 優先序須與 index.html 的 inline script 一致
export function useTheme(): ThemeState {
  const [preference, setPreference] = useState<ThemePreference>(readStored)
  const [systemIsDark, setSystemIsDark] = useState(() => window.matchMedia(DARK_QUERY).matches)

  // 永遠監聽，切回 system 時才有最新值
  useEffect(() => {
    const mq = window.matchMedia(DARK_QUERY)
    const onChange = (e: MediaQueryListEvent) => setSystemIsDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const theme: Theme = preference === 'system' ? (systemIsDark ? 'dark' : 'light') : preference

  useEffect(() => {
    apply(theme)
  }, [theme])

  const setThemePreference = useCallback((next: ThemePreference) => {
    setPreference(next)
    persist(next)
  }, [])

  const cycle = useCallback(() => {
    setThemePreference(CYCLE[(CYCLE.indexOf(preference) + 1) % CYCLE.length])
  }, [preference, setThemePreference])

  // 依畫面上的 theme 切，重讀系統值可能與畫面不一致
  const toggle = useCallback(() => {
    setThemePreference(theme === 'dark' ? 'light' : 'dark')
  }, [theme, setThemePreference])

  return { theme, preference, toggle, cycle, setThemePreference }
}
