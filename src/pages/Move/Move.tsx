import { useLocale } from '@/i18n/useLocale'
import { routes } from '@/data'
import PageHeader from '@/components/ui/PageHeader'
import Reveal from '@/components/ui/Reveal'
import StatList from './components/StatList'
import StickyNote from './components/StickyNote'
import RouteBackground from './components/RouteBackground'
import s from './Move.module.scss'

export default function Move() {
  const { ui, content } = useLocale()
  const { counts, move } = content

  // 沒有路線資料時頁首維持一般高度
  const hasRoutes = routes.length > 0

  return (
    <>
      <section className={hasRoutes ? `${s.hero} ${s.withRoutes}` : s.hero}>
        {hasRoutes && <RouteBackground routes={routes} />}
        <Reveal className={s.heroInner}>
          <PageHeader
            hand={move.eyebrow}
            kicker={`${ui.move.kicker} · ${String(counts.moveGroups).padStart(2, '0')}`}
            title={move.title}
            rule={false} // 下方列表自帶頂線，免雙線
          />
        </Reveal>
      </section>

      <div className={s.page}>
        {/* 顯示全部項目含 TBD，不套 featuredStats 過濾 */}
        <div className={s.groups}>
          {move.groups.map((group, i) => (
            <Reveal key={group.title} index={i}>
              <StatList group={group} />
            </Reveal>
          ))}
        </div>

        {move.note && (
          <Reveal index={move.groups.length}>
            <StickyNote hand={move.note.hand} body={move.note.body} />
          </Reveal>
        )}
      </div>
    </>
  )
}
