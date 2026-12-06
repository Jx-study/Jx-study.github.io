import type { Project } from '@/types'
import Reveal from '@/components/ui/Reveal'
import ProjectRow from '@/features/project/ProjectRow'
import { useUi } from '@/i18n/useLocale'
import s from './ProjectList.module.scss'

interface ProjectListProps {
  projects: Project[]
  showThumbs?: boolean // 首頁精選版型
  onActivate?: (index: number) => void // BUILD 頁同步 sticky 預覽
  headingLevel?: 2 | 3 // 專案名的標題層級
}

// 管 reveal 錯開，回報 active index
export default function ProjectList({ projects, showThumbs, onActivate, headingLevel }: ProjectListProps) {
  const ui = useUi()

  if (!projects.length) {
    return <p className={s.empty}>{ui.project.empty}</p>
  }

  return (
    <ul className={s.list}>
      {projects.map((project, i) => (
        <Reveal key={project.slug} index={i} as="li">
          <ProjectRow
            project={project}
            index={i}
            showThumb={showThumbs}
            onActivate={onActivate}
            priority={i === 0}
            headingLevel={headingLevel}
          />
        </Reveal>
      ))}
    </ul>
  )
}
