import type { Project } from '@/types'
import Figure from '@/components/ui/Figure'
import { displayIndex } from '@/data'
import { useUi } from '@/i18n/useLocale'
import s from './ProjectPreview.module.scss'

interface ProjectPreviewProps {
  project: Project
  index: number // 陣列位置，編號由它推導
}

// BUILD 頁右側 sticky 預覽，顯示目前列的圖與 metadata
// aria-hidden：內容與左側列表重複
export default function ProjectPreview({ project, index }: ProjectPreviewProps) {
  const ui = useUi()
  const shot = project.shots[0] ?? null

  return (
    <aside className={s.preview} aria-hidden="true">
      <Figure
        src={shot?.src ?? null}
        alt=""
        ratio="4 / 3"
        placeholderLabel={ui.project.shotPending}
        className={s.figure}
      />
      <p className={s.meta}>
        <span className={s.name}>
          {displayIndex(index)} · {project.name}
        </span>
        <span className={s.timeline}>{project.timeline}</span>
      </p>
    </aside>
  )
}
