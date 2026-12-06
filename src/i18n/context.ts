import { createContext } from 'react'
import type { Content } from '@/data'
import type { Locale } from './locale'
import type { Ui } from './ui.zh'

export interface LocaleState {
  locale: Locale
  setLocale: (locale: Locale) => void
  ui: Ui
  content: Content
}

export const LocaleContext = createContext<LocaleState | null>(null)
