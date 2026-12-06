import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { contentByLocale } from '@/data'
import { LocaleContext } from './context'
import { HTML_LANG, persistLocale, readStoredLocale } from './locale'
import type { Locale } from './locale'
import { uiByLocale } from './ui'

// 持有語言 state，掛在 main.tsx 最外層，全站只有一份
export default function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    persistLocale(next)
  }, [])

  const ui = uiByLocale[locale]

  // 同步 html lang 與描述，標題依路由由 App 設定
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale]
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.meta.description)
  }, [locale, ui])

  const value = useMemo(
    () => ({ locale, setLocale, ui, content: contentByLocale[locale] }),
    [locale, setLocale, ui],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
