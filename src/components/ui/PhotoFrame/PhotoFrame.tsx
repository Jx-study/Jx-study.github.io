import Figure from '@/components/ui/Figure'
import s from './PhotoFrame.module.scss'

interface PhotoFrameProps {
  src: string | null
  alt: string
  ratio?: string
  rotate?: number // deg，手機由 CSS 歸零
  title?: string
  meta?: string
  placeholderLabel?: string
}

// 白框相片，只用於 MOVE / EXPLORE
export default function PhotoFrame({
  src,
  alt,
  ratio = '4 / 3',
  rotate = 0,
  title,
  meta,
  placeholderLabel,
}: PhotoFrameProps) {
  return (
    <div className={s.wrap} style={{ rotate: `${rotate}deg` }} data-tilt>
      <div className={s.frame}>
        <Figure src={src} alt={alt} ratio={ratio} placeholderLabel={placeholderLabel} />
        {(title || meta) && (
          <div className={s.caption}>
            {title && <p className={s.title}>{title}</p>}
            {meta && <p className={s.meta}>{meta}</p>}
          </div>
        )}
      </div>
    </div>
  )
}
