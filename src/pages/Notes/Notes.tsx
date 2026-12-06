import { useLocale } from '@/i18n/useLocale'
import PageHeader from '@/components/ui/PageHeader'
import NoteList from '@/components/ui/NoteList'
import Reveal from '@/components/ui/Reveal'
import s from './Notes.module.scss'

export default function Notes() {
  const { ui, content } = useLocale()
  const { notes } = content

  return (
    <div className={s.page}>
      <Reveal>
        <PageHeader
          narrow
          kicker={ui.notes.kicker}
          title={ui.notes.title}
          rule={false} // 列表自帶頂線
        />
      </Reveal>

      {/* 列出全部，無資料時走 NoteList 的空狀態 */}
      <div className={s.list}>
        <NoteList notes={notes} emptyLabel={ui.notes.empty} />
      </div>

    </div>
  )
}
