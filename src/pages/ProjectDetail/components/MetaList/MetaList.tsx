import type { Project } from '@/types'
import Badge from '@/components/ui/Badge'
import Icon from '@/components/ui/Icon'
import MetaRow from '@/components/ui/MetaRow'
import { useUi } from '@/i18n/useLocale'
import s from './MetaList.module.scss'

interface MetaListProps {
  project: Project
}

// 詳情頁的 ROLE、TIMELINE、STACK、LINKS
export default function MetaList({ project }: MetaListProps) {
  const ui = useUi()

  return (
    <dl className={s.list}>
      <MetaRow label="ROLE" as="dl-pair">
        {/* 順序同 BUILD 列表，duties 未填時只有團隊標籤 */}
        <span className={s.role}>
          {project.team ? (
            <>
              <Badge variant="team" title={ui.project.teamTitle}>
                {project.team.label}
              </Badge>
              {project.team.duties && project.team.duties.length > 0 && (
                <>
                  <span className={s.roleLabel}>{ui.project.duties}</span>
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
          <span className={s.roleText}>{project.role}</span>
        </span>
      </MetaRow>

      <MetaRow label="TIMELINE" as="dl-pair">
        {project.timeline}
      </MetaRow>

      <MetaRow label="STACK" as="dl-pair">
        <span className={s.stackList}>
          {project.stack.map((tech) => (
            <Badge key={tech} variant="stack">
              {tech}
            </Badge>
          ))}
        </span>
      </MetaRow>

      {project.links.length > 0 && (
        <MetaRow label="LINKS" as="dl-pair">
          <span className={s.links}>
            {project.links.map((link) => (
              <a
                className={s.link}
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {link.label}
                <Icon name="external" size={12} />
              </a>
            ))}
          </span>
        </MetaRow>
      )}
    </dl>
  )
}
