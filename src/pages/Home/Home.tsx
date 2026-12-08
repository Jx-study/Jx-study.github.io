import { useLocale } from '@/i18n/useLocale'
import { hrefFor } from '@/config/nav'
import Icon from '@/components/ui/Icon'
import NoteList from '@/components/ui/NoteList'
import PhotoFrame from '@/components/ui/PhotoFrame'
import Reveal from '@/components/ui/Reveal'
import ProjectList from '@/features/project/ProjectList'
import Hero from './components/Hero'
import GuideCard from './components/GuideCard'
import SectionHeader from './components/SectionHeader'
import home from './Home.module.scss'

export default function Home() {
  const { ui, content } = useLocale()
  const { counts, explore, featuredNotes, featuredProjects, featuredStats, move, profile } = content
  // EXPLORE 導引只預告一張，有真實照片才顯示
  const explorePreview = counts.explore > 0 ? (explore.find((e) => e.image !== null) ?? null) : null

  return (
    <>
      {/* Hero 滿版，自己帶 container */}
      <Hero profile={profile} />

      {/* BUILD 精選 */}
      <section className={home.container}>
        <SectionHeader title="BUILD" />
        <ProjectList projects={featuredProjects} showThumbs headingLevel={3} />
        <a className={home.moreLink} href={hrefFor('build')}>
          <Icon name="grid" />
          {ui.home.buildLink}
          <Icon name="next" />
        </a>
      </section>

      {/* MOVE 預告數字，EXPLORE 預告照片 */}
      <section className={`${home.container} ${home.guides}`}>
        <Reveal index={0}>
          <GuideCard
            href={hrefFor('move')}
            eyebrow={move.eyebrow}
            title="MOVE"
            linkLabel={ui.home.moveLink}
            linkIcon="training"
          >
            {/* 只列已填數值的項目，全未填時出一行待補 */}
            {featuredStats.length > 0 ? (
              <div className={home.stats}>
                {featuredStats.map((stat) => (
                  <div className={home.stat} key={stat.label}>
                    <span className={home.statLabel}>{stat.label}</span>
                    <span className={home.statValue}>{stat.value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className={home.statsEmpty}>{ui.home.moveEmpty}</p>
            )}
          </GuideCard>
        </Reveal>

        {explorePreview && (
          <Reveal index={1}>
            <GuideCard
              href={hrefFor('explore')}
              eyebrow={ui.home.exploreEyebrow}
              title="EXPLORE"
              linkLabel={ui.home.exploreLink}
              linkIcon="outdoor"
            >
              <div className={home.photo}>
                <PhotoFrame
                  src={explorePreview.image}
                  alt={explorePreview.alt}
                  rotate={explorePreview.rotate}
                  placeholderLabel={ui.explore.photoPending}
                />
              </div>
            </GuideCard>
          </Reveal>
        )}
      </section>

      {/* Field Notes，沒有筆記時整區不渲染 */}
      {featuredNotes.length > 0 && (
        <section className={home.containerNotes}>
          <SectionHeader
            eyebrow={ui.home.notesEyebrow}
            title={ui.home.notesTitle}
            link={{ label: ui.home.notesLink, href: hrefFor('notes'), icon: 'notes' }}
          />
          <NoteList notes={featuredNotes} />
        </section>
      )}
    </>
  )
}
