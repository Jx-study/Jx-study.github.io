import type { Note } from '@/types'
import Reveal from '@/components/ui/Reveal'
import { useUi } from '@/i18n/useLocale'
import s from './NoteList.module.scss'

interface NoteListProps {
  notes: Note[]
  emptyLabel?: string // 無筆記時顯示
}

export default function NoteList({ notes, emptyLabel }: NoteListProps) {
  const ui = useUi()

  if (!notes.length) {
    return <p className={s.empty}>{emptyLabel ?? ui.notes.emptyDefault}</p>
  }

  return (
    <ul className={s.list}>
      {notes.map((note, i) => (
        <Reveal as="li" key={note.href + note.title} index={i} className={s.item}>
          <a className={s.link} href={note.href}>
            <span className={s.date}>{note.date}</span>
            <span className={s.title}>{note.title}</span>
          </a>
        </Reveal>
      ))}
    </ul>
  )
}
