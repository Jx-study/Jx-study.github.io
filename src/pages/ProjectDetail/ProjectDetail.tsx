import { displayIndex } from '@/data'
import { useLocale } from '@/i18n/useLocale'
import { hrefFor } from '@/config/nav'
import Icon from '@/components/ui/Icon'
import NotFound from '@/pages/NotFound'
import MetaList from './components/MetaList'
import ShotGallery from './components/ShotGallery'
import s from './ProjectDetail.module.scss'

interface ProjectDetailProps {
  slug: string
}

// 僅支援 **粗體** 與 `行內程式碼`，避免為了簡單排版引入完整 Markdown 解析器
function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={i}>{part.slice(1, -1)}</code>
    }
    return part
  })
}

export default function ProjectDetail({ slug }: ProjectDetailProps) {
  const { ui, content } = useLocale()
  const { projects } = content
  // 用 findIndex，eyebrow 編號要由陣列位置推導
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  if (!project) return <NotFound />

  const hasShots = project.shots.length > 0
  const primaryLink = project.links.find((link) => link.primary)
  const prev = projects[index - 1]
  const next = projects[index + 1]

  return (
    <article className={s.page}>
      <a className={s.back} href={hrefFor('build')}>
        <Icon name="back" />
        {ui.detail.back}
      </a>

      {/* 沒截圖時不渲染截圖區，metadata 移到右欄 */}
      <div className={hasShots ? s.top : `${s.top} ${s.noShots}`}>
        <div className={s.head}>
          <p className={s.eyebrow}>
            {displayIndex(index)} · {project.kind}
          </p>
          <h1 className={s.title}>{project.name}</h1>
          <p className={s.tagline}>{project.tagline}</p>
          {primaryLink && (
            <a className={s.primary} href={primaryLink.href} target="_blank" rel="noreferrer">
              {ui.detail.openLive}
              <Icon name="external" />
            </a>
          )}
          {hasShots && <MetaList project={project} />}
        </div>

        {hasShots ? <ShotGallery shots={project.shots} /> : <MetaList project={project} />}
      </div>

      <div className={s.prose}>
        {project.sections.map((section) => (
          <section className={s.section} key={section.heading}>
            <h2 className={s.heading}>{section.heading}</h2>
            {/* 以 \n\n 分段，一段一個 p */}
            {section.body.split('\n\n').map((para) => (
              <p className={s.para} key={para.slice(0, 24)}>
                {renderInline(para)}
              </p>
            ))}
          </section>
        ))}
      </div>

      {/* 上一個／下一個依資料順序 */}
      <nav className={s.pager} aria-label={ui.detail.pagerAria}>
        {prev ? (
          <a className={s.pagerLink} href={`#/build/${prev.slug}`}>
            <span className={s.pagerDir}>
              <Icon name="prev" />
              {ui.detail.prev}
            </span>
            <span className={s.pagerName}>{prev.name}</span>
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a className={`${s.pagerLink} ${s.pagerNext}`} href={`#/build/${next.slug}`}>
            <span className={s.pagerDir}>
              {ui.detail.next}
              <Icon name="next" />
            </span>
            <span className={s.pagerName}>{next.name}</span>
          </a>
        )}
      </nav>
    </article>
  )
}
