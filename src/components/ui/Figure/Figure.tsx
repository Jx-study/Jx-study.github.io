import { useImageStatus } from '@/hooks/useImageStatus'
import Placeholder from '@/components/ui/Placeholder'
import Skeleton from '@/components/ui/Skeleton'
import s from './Figure.module.scss'

interface FigureProps {
  src: string | null // null 時只顯示斜紋，不渲染 <img>
  alt: string
  ratio: string // aspect-ratio 字串如 '4 / 3'，先佔位免 CLS
  priority?: boolean // 首屏圖：eager + fetchpriority high
  placeholderLabel?: string // 無圖或載入失敗時顯示
  caption?: string
  className?: string
}

// 所有圖片走這裡，不直接寫 <img>
// 先佔位、載入完才淡入、無圖時顯示斜紋
function FigureInner({
  src,
  alt,
  ratio,
  priority = false,
  placeholderLabel,
  caption,
  className,
}: FigureProps) {
  const { status, ref, onLoad, onError } = useImageStatus()

  const loaded = status === 'loaded'
  // 無圖或載入失敗改用 Placeholder，只有載入中顯示 Skeleton
  const empty = !src || status === 'error'

  return (
    <figure className={`${s.figure} ${className ?? ''}`}>
      <div className={s.frame} style={{ aspectRatio: ratio }}>
        {empty ? (
          <Placeholder label={placeholderLabel} />
        ) : (
          <>
            {!loaded && <Skeleton />}
            <img
              ref={ref}
              className={s.img}
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : 'auto'}
              decoding="async"
              data-loaded={loaded}
              onLoad={onLoad}
              onError={onError}
            />
          </>
        )}
      </div>
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  )
}

// key 綁 src，換圖時重建使 status 回到 loading
export default function Figure(props: FigureProps) {
  return <FigureInner {...props} key={props.src ?? 'empty'} />
}
