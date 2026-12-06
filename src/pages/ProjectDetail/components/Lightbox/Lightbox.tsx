import { useEffect, useRef } from 'react'
import Figure from '@/components/ui/Figure'
import Icon from '@/components/ui/Icon'
import { useUi } from '@/i18n/useLocale'
import s from './Lightbox.module.scss'

const SWIPE_THRESHOLD = 48 // px，免點擊手抖誤判為滑動

interface LightboxProps {
  src: string | null
  alt: string
  label: string // 圖說，例如 01 / 04 ・ 說明
  onClose: () => void
  // 有值才啟用左右切換與 swipe，單張圖不傳
  onPrev?: () => void
  onNext?: () => void
}

// 放大檢視，點任意處或 Esc 關閉
// 關閉層用 button，鍵盤與讀屏才能操作
export default function Lightbox({ src, alt, label, onClose, onPrev, onNext }: LightboxProps) {
  const ui = useUi()
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    // 鎖住底層捲動
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    // 焦點移進來，Enter 才有作用對象
    closeRef.current?.focus()

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
    }
  }, [onClose])

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    const startX = touchX.current
    touchX.current = null
    if (startX == null) return

    const endX = e.changedTouches[0]?.clientX ?? startX
    const dx = endX - startX
    if (Math.abs(dx) < SWIPE_THRESHOLD) return

    // 擋掉隨後的合成 click，免 .dismiss 把滑動當關閉
    e.preventDefault()
    if (dx < 0) onNext?.()
    else onPrev?.()
  }

  return (
    <div
      className={s.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button ref={closeRef} className={s.dismiss} type="button" onClick={onClose}>
        <span className={s.srOnly}>{ui.gallery.closeZoom}</span>
      </button>

      <div className={s.stage}>
        <Figure
          src={src}
          alt={alt}
          ratio="4 / 3"
          priority
          placeholderLabel={ui.project.shotPending}
          className={s.figure}
        />
        <p className={s.meta}>
          <span>{label}</span>
          <span className={s.close}>
            <Icon name="close" size={12} />
            CLOSE · ESC
          </span>
        </p>
      </div>
    </div>
  )
}
