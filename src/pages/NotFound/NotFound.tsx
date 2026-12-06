import PageHeader from '@/components/ui/PageHeader'
import PageLinks from './components/PageLinks'
import Reveal from '@/components/ui/Reveal'
import { useUi } from '@/i18n/useLocale'
import s from './NotFound.module.scss'

export default function NotFound() {
  const ui = useUi()

  return (
    <div className={s.page}>
      <Reveal>
        <PageHeader
          narrow
          kicker={ui.notFound.kicker}
          title={ui.notFound.title}
          intro={ui.notFound.intro}
        />
      </Reveal>

      <PageLinks pages={['build', 'move', 'explore', 'home']} />
    </div>
  )
}
