import type { CSSProperties, ReactElement } from 'react'
import type { ThemePreference } from '@/hooks/useTheme'
import { useUi } from '@/i18n/useLocale'
import s from './ThemeToggle.module.scss'

// 每個圖示疊兩組 path：線條（未選中）與實心（選中）
// 交叉淡入淡出，小尺寸下 morph 會糊
const OPTIONS: { value: ThemePreference; icon: ReactElement }[] = [
  {
    value: 'light',
    icon: (
      <>
        <g className={s.line} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="12" cy="12" r="4.4" />
          <path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" />
        </g>
        <g className={s.solid}>
          <circle cx="12" cy="12" r="5.2" fill="currentColor" />
          <path
            d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.7 4.7l1.9 1.9M17.4 17.4l1.9 1.9M19.3 4.7l-1.9 1.9M6.6 17.4l-1.9 1.9"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </g>
      </>
    ),
  },
  {
    value: 'dark',
    icon: (
      <>
        <g
          className={s.line}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.6 13.1A8.6 8.6 0 1 1 10.9 3.4 6.7 6.7 0 0 0 20.6 13.1z" />
        </g>
        <g className={s.solid}>
          <path d="M20.9 13.2A9 9 0 1 1 10.8 3.1 7 7 0 0 0 20.9 13.2z" fill="currentColor" />
        </g>
      </>
    ),
  },
  {
    value: 'system',
    icon: (
      <>
        <g
          className={s.line}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3.2" y="4.6" width="17.6" height="11.8" rx="2" />
          <path d="M12 16.4v2.6M9 19.6h6" />
        </g>
        <g className={s.solid}>
          <rect x="2.8" y="4.2" width="18.4" height="12.4" rx="2.2" fill="currentColor" />
          <path d="M10.9 16.6h2.2v2.4h-2.2z" fill="currentColor" />
          <rect x="8.4" y="18.8" width="7.2" height="2.1" rx="1.05" fill="currentColor" />
        </g>
      </>
    ),
  },
]

const LABELS: Record<ThemePreference, string> = {
  light: 'DAY',
  dark: 'NIGHT',
  system: 'AUTO',
}

interface ThemeToggleProps {
  preference: ThemePreference
  setThemePreference: (p: ThemePreference) => void
}

// 三態用 radiogroup，兩態開關表達不了跟隨系統
// roving tabindex：組內只有選中項可 Tab，方向鍵切換
// 狀態由 App 持有，useTheme 只能呼叫一次
export default function ThemeToggle({ preference, setThemePreference }: ThemeToggleProps) {
  const ui = useUi()
  const index = OPTIONS.findIndex((o) => o.value === preference)

  // 方向鍵循環切換，焦點跟到新選項
  const move = (delta: number, from: HTMLElement) => {
    const next = (index + delta + OPTIONS.length) % OPTIONS.length
    setThemePreference(OPTIONS[next].value)
    const buttons = from.parentElement?.querySelectorAll<HTMLButtonElement>('[role="radio"]')
    buttons?.[next]?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault()
        move(1, target)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault()
        move(-1, target)
        break
      default:
    }
  }

  return (
    <div className={s.wrap}>
      <span className={s.label}>{LABELS[preference]}</span>
      <div
        className={s.track}
        role="radiogroup"
        aria-label={ui.theme.group}
        onKeyDown={onKeyDown}
        // 指示塊位置來自狀態
        style={{ '--thumb-index': index } as CSSProperties}
      >
        <span className={s.thumb} aria-hidden="true" />
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={s.option}
            role="radio"
            aria-checked={preference === option.value}
            aria-label={ui.theme[option.value]}
            title={ui.theme[option.value]}
            tabIndex={preference === option.value ? 0 : -1}
            onClick={() => setThemePreference(option.value)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {option.icon}
            </svg>
          </button>
        ))}
      </div>
    </div>
  )
}
