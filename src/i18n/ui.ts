import type { Locale } from './locale'
import { en } from './ui.en'
import { zh } from './ui.zh'
import type { Ui } from './ui.zh'

export const uiByLocale: Record<Locale, Ui> = { zh, en }
