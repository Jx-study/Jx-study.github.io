import { useState } from 'react'
import { useLocale } from '@/i18n/useLocale'
import PageHeader from '@/components/ui/PageHeader'
import PhotoFrame from '@/components/ui/PhotoFrame'
import Reveal from '@/components/ui/Reveal'
import Lightbox from '@/pages/ProjectDetail/components/Lightbox'
import s from './Explore.module.scss'

export default function Explore() {
  const { ui, content } = useLocale()
  const { counts, explore } = content
  // 只有已有照片的項目能放大
  const [zoomIndex, setZoomIndex] = useState<number | null>(null)
  const zoomEntry = zoomIndex != null ? explore[zoomIndex] : undefined

  return (
    <div className={s.page}>
      <Reveal>
        <PageHeader
          hand={ui.explore.hand}
          // 只算有照片的筆數，為 0 時不顯示計數
          kicker={
            counts.explore > 0
              ? `${ui.explore.kicker} · ${String(counts.explore).padStart(2, '0')} & ${ui.explore.kickerMore}`
              : ui.explore.kicker
          }
          title={ui.explore.title}
        />
      </Reveal>

      {/* 白框與歪斜由 PhotoFrame 處理，這裡只排版 */}
      <div className={s.wall}>
        {explore.map((entry, i) => (
          // 佔位項目內容相同，靜態清單用位置當 key
          <Reveal key={i} index={i}>
            {entry.image ? (
              <button
                type="button"
                className={s.photoButton}
                onClick={() => setZoomIndex(i)}
                aria-label={ui.explore.zoomAria(entry.title)}
                data-cursor-label={ui.explore.zoomCursor}
              >
                <PhotoFrame
                  src={entry.image}
                  alt={entry.alt}
                  rotate={entry.rotate}
                  title={entry.title}
                  meta={entry.meta}
                />
              </button>
            ) : (
              <PhotoFrame
                src={entry.image}
                alt={entry.alt}
                rotate={entry.rotate}
                title={entry.title}
                meta={entry.meta}
                placeholderLabel={ui.explore.photoPending}
              />
            )}
          </Reveal>
        ))}
      </div>

      {zoomEntry?.image && (
        <Lightbox
          src={zoomEntry.image}
          alt={zoomEntry.alt}
          label={`${zoomEntry.title} · ${zoomEntry.meta}`}
          onClose={() => setZoomIndex(null)}
        />
      )}
    </div>
  )
}
