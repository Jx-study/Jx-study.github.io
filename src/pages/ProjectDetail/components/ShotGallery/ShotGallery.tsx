import { useEffect, useState } from 'react'
import type { Shot } from '@/types'
import Figure from '@/components/ui/Figure'
import Icon from '@/components/ui/Icon'
import { useUi } from '@/i18n/useLocale'
import Lightbox from '../Lightbox'
import s from './ShotGallery.module.scss'

interface ShotGalleryProps {
  shots: Shot[]
}

// 格式為 01 / 04 ・ 說明
const labelFor = (shots: Shot[], i: number) =>
  `${String(i + 1).padStart(2, '0')} / ${String(shots.length).padStart(2, '0')} ・ ${shots[i].caption}`

// 截圖區：主圖、縮圖列、左右鍵切換、點主圖放大
// 呼叫端保證 shots 非空
export default function ShotGallery({ shots }: ShotGalleryProps) {
  const ui = useUi()
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  // 左右鍵切換，放大檢視開著時仍有效
  useEffect(() => {
    if (shots.length < 2) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      const step = e.key === 'ArrowRight' ? 1 : -1
      setActive((i) => (i + step + shots.length) % shots.length)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [shots.length])

  // 預載下一張，切換才不會閃
  useEffect(() => {
    const next = shots[(active + 1) % shots.length]
    if (!next) return
    const img = new Image()
    img.src = next.src
  }, [active, shots])

  const shot = shots[active]
  const label = labelFor(shots, active)

  return (
    <div className={s.gallery}>
      <button
        className={s.main}
        type="button"
        onClick={() => setZoomed(true)}
        aria-label={ui.gallery.zoomAria(shot.caption)}
        data-cursor-label={ui.gallery.zoomCursor}
      >
        <Figure src={shot.src} alt={shot.alt} ratio="4 / 3" priority placeholderLabel={ui.project.shotPending} />
        <span className={s.zoom}>
          <Icon name="zoom" size={12} />
          {ui.gallery.zoom}
        </span>
      </button>

      <p className={s.label}>{label}</p>

      {/* 單張時不需縮圖列與操作提示 */}
      {shots.length > 1 && (
        <div className={s.controls}>
          <div className={s.thumbs}>
            {shots.map((item, i) => (
              <button
                className={s.thumb}
                key={item.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={ui.gallery.thumbAria(String(i + 1).padStart(2, '0'))}
                aria-current={i === active}
                data-cursor-label={ui.gallery.thumbCursor}
                // 邊框色由 active 狀態決定
                style={{ borderColor: i === active ? 'var(--accent)' : 'var(--line)' }}
              >
                <Figure src={item.src} alt="" ratio="4 / 3" />
              </button>
            ))}
          </div>

          <div className={s.arrows}>
            <button
              className={s.arrow}
              type="button"
              onClick={() => setActive((i) => (i - 1 + shots.length) % shots.length)}
              aria-label={ui.detail.prev}
            >
              <Icon name="prev" size={14} />
            </button>
            <button
              className={s.arrow}
              type="button"
              onClick={() => setActive((i) => (i + 1) % shots.length)}
              aria-label={ui.detail.next}
            >
              <Icon name="next" size={14} />
            </button>
          </div>
        </div>
      )}

      {zoomed && (
        <Lightbox
          src={shot.src}
          alt={shot.alt}
          label={label}
          onClose={() => setZoomed(false)}
          onPrev={shots.length > 1 ? () => setActive((i) => (i - 1 + shots.length) % shots.length) : undefined}
          onNext={shots.length > 1 ? () => setActive((i) => (i + 1) % shots.length) : undefined}
        />
      )}
    </div>
  )
}
