import s from './StickyNote.module.scss'

interface StickyNoteProps {
  hand: string // 手寫體那一行
  body: string
}

// 微歪斜的便條，手機版由 CSS 歸正
export default function StickyNote({ hand, body }: StickyNoteProps) {
  return (
    <div className={s.note}>
      <p className={s.hand}>{hand}</p>
      <p className={s.body}>{body}</p>
    </div>
  )
}
