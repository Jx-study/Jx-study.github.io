import Icon from '@/components/ui/Icon'
import { useUi } from '@/i18n/useLocale'
import s from './BackToTop.module.scss'

interface BackToTopProps {
  visible: boolean
}

export default function BackToTop({ visible }: BackToTopProps) {
  const ui = useUi()
  const scrollTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      className={s.button}
      data-visible={visible}
      onClick={scrollTop}
      aria-label={ui.backToTop}
      // 隱藏時移出 Tab 序列
      tabIndex={visible ? 0 : -1}
    >
      <Icon name="top" size={12} />
      TOP
    </button>
  )
}
