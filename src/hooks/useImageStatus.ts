import { useCallback, useState } from 'react'

export type ImageStatus = 'loading' | 'loaded' | 'error'

/* 回傳 status 與要綁到 <img> 的 ref / onLoad / onError；換圖時由呼叫端以 key 重建 */
export function useImageStatus() {
  const [status, setStatus] = useState<ImageStatus>('loading')

  // 快取圖可能在綁 onLoad 前就載完而收不到 load
  // ref callback 在 commit 時補查 complete
  const ref = useCallback((el: HTMLImageElement | null) => {
    if (el?.complete && el.naturalWidth > 0) setStatus('loaded')
  }, [])

  const onLoad = useCallback(() => setStatus('loaded'), [])
  const onError = useCallback(() => setStatus('error'), [])

  return { status, ref, onLoad, onError }
}
