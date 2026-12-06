import { LOCALES, LOCALE_LABEL } from '@/i18n/locale'
import type { Locale } from '@/i18n/locale'
import { useLocale } from '@/i18n/useLocale'
import s from './LanguageToggle.module.scss'

// 兩段 radiogroup，方向鍵切換，只有選中項可 Tab
export default function LanguageToggle() {
  const { locale, setLocale, ui } = useLocale()

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (step === 0) return
    e.preventDefault()
    const next = LOCALES[(LOCALES.indexOf(locale) + step + LOCALES.length) % LOCALES.length]
    setLocale(next)
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]')[LOCALES.indexOf(next)]?.focus()
  }

  return (
    <div className={s.track} role="radiogroup" aria-label={ui.language.group} onKeyDown={onKeyDown}>
      {LOCALES.map((value: Locale) => (
        <button
          key={value}
          type="button"
          className={s.option}
          role="radio"
          lang={value === 'zh' ? 'zh-Hant' : 'en'}
          aria-checked={locale === value}
          aria-label={ui.language[value]}
          title={ui.language[value]}
          tabIndex={locale === value ? 0 : -1}
          onClick={() => setLocale(value)}
        >
          {LOCALE_LABEL[value]}
        </button>
      ))}
    </div>
  )
}
