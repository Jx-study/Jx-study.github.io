export const LOCALES = ['zh', 'en'] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'zh'
export const LOCALE_STORAGE_KEY = 'jx-locale'

// html lang 屬性值
export const HTML_LANG: Record<Locale, string> = {
  zh: 'zh-Hant',
  en: 'en',
}

// 切換鈕上的文字，不翻譯
export const LOCALE_LABEL: Record<Locale, string> = {
  zh: '中',
  en: 'EN',
}

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (LOCALES as readonly string[]).includes(value)

export function readStoredLocale(): Locale {
  try {
    const v = localStorage.getItem(LOCALE_STORAGE_KEY)
    if (isLocale(v)) return v
  } catch {
    // 隱私模式會丟例外
  }
  return DEFAULT_LOCALE
}

export function persistLocale(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // 無法持久化不影響本次切換
  }
}
