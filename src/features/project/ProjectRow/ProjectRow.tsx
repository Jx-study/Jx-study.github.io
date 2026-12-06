import type { Project } from '@/types'
import Badge from '@/components/ui/Badge'
import Figure from '@/components/ui/Figure'
import Icon from '@/components/ui/Icon'
import { displayIndex } from '@/data'
import { useUi } from '@/i18n/useLocale'
import s from './ProjectRow.module.scss'

interface ProjectRowProps {
  project: Project
  index: number
  showThumb?: boolean
  onActivate?: (index: number) => void // BUILD 頁同步 sticky 預覽
  priority?: boolean
  headingLevel?: 2 | 3 // 依所在頁面的標題層級
}

// 首頁精選與 BUILD 頁共用，差別只在 showThumb
export default function ProjectRow({
  project,
  index,
  showThumb = false,
  onActivate,
  priority = false,
  headingLevel = 2,
}: ProjectRowProps) {
  const ui = useUi()
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  const thumb = project.shots[0] ?? null
  // 沒有截圖就不留縮圖欄，不放空佔位
  const hasThumb = showThumb && thumb !== null

  // 連結只包專案名，靠 ::after 撐滿整列，讀屏不會把標籤念進連結名稱
  return (
    <article
      className={[s.row, showThumb && s.featured, hasThumb && s.withThumb].filter(Boolean).join(' ')}
      onMouseOver={() => onActivate?.(index)}
      onFocus={() => onActivate?.(index)}
    >
      <span className={s.index}>{displayIndex(index)}</span>

      <div className={s.body}>
        <Heading className={s.name}>
          <a className={s.link} href={`#/build/${project.slug}`}>
            {project.name}
          </a>
        </Heading>

        <p className={s.tagline}>{project.tagline}</p>

        {/* 團隊專案的角色與人數在列表上就要看得到 */}
        {project.team && (
          <p className={s.teamLine}>
            {[project.team.role, project.team.size].filter(Boolean).join(' · ')}
          </p>
        )}

        {/* 順序：專案性質、團隊分工、技術棧；duties 未填只出團隊標籤 */}
        <div className={s.tags}>
          {project.team ? (
            <>
              <Badge variant="team" title={ui.project.teamTitle}>
                {project.team.label}
              </Badge>
              {project.team.duties && project.team.duties.length > 0 && (
                <>
                  <span className={s.tagsLabel}>{ui.project.duties}</span>
                  {project.team.duties.map((duty) => (
                    <Badge key={duty} variant="role">
                      {duty}
                    </Badge>
                  ))}
                </>
              )}
            </>
          ) : (
            <Badge variant="solo" title={ui.project.soloTitle}>
              {ui.project.solo}
            </Badge>
          )}

          {project.stack.map((tech) => (
            <Badge key={tech} variant="stack">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {hasThumb && (
        <div className={s.thumb}>
          <Figure src={thumb.src} alt={thumb.alt} ratio="16 / 10" priority={priority} />
          <span className={s.shots}>
            {String(project.shots.length).padStart(2, '0')} {ui.project.shots}
            <Icon name="next" size={12} />
          </span>
        </div>
      )}
    </article>
  )
}
