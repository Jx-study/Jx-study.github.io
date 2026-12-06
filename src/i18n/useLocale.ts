import { useContext } from 'react'
import { LocaleContext } from './context'
import type { LocaleState } from './context'

export function useLocale(): LocaleState {
  const state = useContext(LocaleContext)
  if (!state) throw new Error('useLocale 必須在 LocaleProvider 內使用')
  return state
}

// 只要介面文字
export const useUi = () => useLocale().ui

// 只要內容資料
export const useContent = () => useLocale().content
