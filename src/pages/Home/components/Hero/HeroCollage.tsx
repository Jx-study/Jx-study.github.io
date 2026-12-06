import type { CSSProperties } from 'react'
import type { HeroPhoto } from '@/types'
import { displayIndex } from '@/data'
import { useImageStatus } from '@/hooks/useImageStatus'
import Placeholder from '@/components/ui/Placeholder'
import Skeleton from '@/components/ui/Skeleton'
import s from './Hero.module.scss'

// 入場 delay（秒），依照片順序遞增
const ENTER_DELAY_S = 0.18
const ENTER_STEP_S = 0.12
const PRIORITY_COUNT = 2 // 前兩張在首屏最上方，優先載入

interface HeroCollageProps {
  photos: HeroPhoto[]
}

// 兩欄瀑布流拼貼，依照片原比例伸縮
export default function HeroCollage({ photos }: HeroCollageProps) {
  // 奇數位進左欄，偶數位進右欄
  const columns = [
    photos.filter((_, i) => i % 2 === 0),
    photos.filter((_, i) => i % 2 === 1),
  ]

  return (
    <div className={s.collage}>
      {columns.map((column, col) => (
        <div key={col} className={s.collageExit} data-exit={col === 0 ? 'left' : 'right'}>
          <div className={s.column} data-col={col === 0 ? 'left' : 'right'}>
            {column.map((photo) => {
              const slot = photos.indexOf(photo)
              return (
                // key 綁 src，換圖時重建使載入狀態歸零
                <Tile
                  key={photo.src ?? slot}
                  photo={photo}
                  slot={slot}
                  priority={slot < PRIORITY_COUNT}
                />
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

interface TileProps {
  photo: HeroPhoto
  slot: number // 0-based 照片位置
  priority: boolean
}

// 單格拍立得相框，外層視差、內層入場
function Tile({ photo, slot, priority }: TileProps) {
  const [fx, fy] = photo.from
  const { status, ref, onLoad, onError } = useImageStatus()

  const loaded = status === 'loaded'

  // rotate / --fx / --fy / 視差係數皆來自資料
  const shift: CSSProperties = { '--pf': `${photo.parallax}px` } as CSSProperties
  const frame: CSSProperties = {
    '--fx': `${fx}px`,
    '--fy': `${fy}px`,
    rotate: `${photo.rotate}deg`,
    animationDelay: `${(ENTER_DELAY_S + slot * ENTER_STEP_S).toFixed(2)}s`,
  } as CSSProperties

  return (
    <div className={s.tile} style={shift} data-hide-at={photo.hideAt ?? undefined}>
      <figure className={s.frame} style={frame}>
        <div className={s.photo}>
          {photo.src && status !== 'error' ? (
            <>
              {!loaded && <Skeleton />}
              <img
                ref={ref}
                className={s.img}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading={priority ? 'eager' : 'lazy'}
                fetchPriority={priority ? 'high' : 'auto'}
                decoding="async"
                data-loaded={loaded}
                onLoad={onLoad}
                onError={onError}
              />
            </>
          ) : (
            // 中性編號，不當成已有內容
            <Placeholder label={`PHOTO ${displayIndex(slot)}`} />
          )}
        </div>
        <figcaption className={s.caption}>
          <span className={s.captionText}>{photo.caption ?? displayIndex(slot)}</span>
        </figcaption>
      </figure>
    </div>
  )
}
