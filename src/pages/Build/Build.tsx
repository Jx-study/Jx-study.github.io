import { useState } from 'react'
import { useLocale } from '@/i18n/useLocale'
import PageHeader from '@/components/ui/PageHeader'
import Reveal from '@/components/ui/Reveal'
import ProjectList from '@/features/project/ProjectList'
import ProjectPreview from './components/ProjectPreview'
import s from './Build.module.scss'

export default function Build() {
  const { ui, content } = useLocale()
  const { counts, projects } = content
  // 至少一個專案有截圖才渲染預覽
  const hasAnyShots = projects.some((p) => p.shots.length > 0)
  // 預覽跟著列表 hover／focus，預設第一列免空白
  const [active, setActive] = useState(0)
  const activeProject = projects[active] ?? projects[0]

  return (
    <div className={s.page}>
      <Reveal>
        <PageHeader
          kicker={`${ui.build.kicker} · ${String(counts.projects).padStart(2, '0')}`}
          title={ui.build.title}
          rule={false} // 列表第一列自帶頂線
        />
      </Reveal>

      {/* 縮圖交給右側預覽，全無截圖時列表吃滿整欄 */}
      <div className={`${s.body} ${hasAnyShots ? s.withPreview : ''}`}>
        <ProjectList projects={projects} onActivate={hasAnyShots ? setActive : undefined} />

        {hasAnyShots && activeProject && <ProjectPreview project={activeProject} index={active} />}
      </div>

    </div>
  )
}
