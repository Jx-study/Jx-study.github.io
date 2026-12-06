import type { ContactLink, Profile } from '@/types'
import { isFilledText } from '@/data'
import Icon from '@/components/ui/Icon'
import MetaRow from '@/components/ui/MetaRow'
import { usePointerParallax } from '@/hooks/usePointerParallax'
import CyclingVerb from './CyclingVerb'
import HeroCollage from './HeroCollage'
import { useVerbCycle } from './useVerbCycle'
import s from './Hero.module.scss'

const isExternal = (href: string) => href.startsWith('http')
const hasTarget = (item: ContactLink) => {
  const href = item.href.trim()
  return href !== '' && href !== '#'
}

interface HeroProps {
  profile: Profile
}

// 首頁 Hero：版面骨架、視差 ref、組合子元件，動畫在 CSS
// 動詞 index 在此取一次傳給三行，各自計時會漂移
// 不標 data-reveal，Hero 在首屏走自己的入場動畫
export default function Hero({ profile }: HeroProps) {
  const heroRef = usePointerParallax<HTMLElement>()
  const verbIndex = useVerbCycle(heroRef, profile.verbs[0]?.length ?? 0)

  // 無障礙名稱固定用每行第一個動詞，不隨輪播變動
  const headlineLabel = profile.headline
    .map((tail, i) => [profile.verbs[i]?.[0], tail].filter(Boolean).join(' '))
    .join(' ')

  const quickLinks = profile.contact.filter(hasTarget)

  return (
    <section className={s.hero} ref={heroRef}>
      <div className={s.grid}>
        {/* 文字欄，反向位移與照片相對運動 */}
        <div className={s.textExit}>
          <div className={s.textShift}>
            <h1 className={s.headline} aria-label={headlineLabel}>
              {profile.headline.map((tail, i) => (
                <span
                  key={tail}
                  className={i === profile.headline.length - 1 ? s.lineMuted : s.line}
                  // 名稱由 h1 的 aria-label 提供，免逐字母念出
                  aria-hidden="true"
                >
                  <CyclingVerb words={profile.verbs[i] ?? []} index={verbIndex} />
                  <span className={s.tail}>{tail}</span>
                </span>
              ))}
            </h1>

            {/* 自我介紹未填就不渲染 */}
            {isFilledText(profile.intro) && <p className={s.intro}>{profile.intro}</p>}

            <dl className={s.facts}>
              {profile.facts.map((fact) => (
                <MetaRow key={fact.label} label={fact.label} as="dl-pair">
                  {fact.value}
                </MetaRow>
              ))}
            </dl>

            {/* 對外快速入口（履歷 / GitHub / Email），不與下方 BUILD 重複 */}
            {quickLinks.length > 0 && (
              <div className={s.actions}>
                {quickLinks.map((item) => {
                  const external = isExternal(item.href)
                  const primary = item.label === 'RESUME'
                  return (
                    <a
                      key={item.label}
                      className={primary ? s.actionPrimary : s.action}
                      href={item.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer' : undefined}
                    >
                      <span>{item.label}</span>
                      {external && <Icon name="external" size={13} />}
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <HeroCollage photos={profile.heroPhotos} />
      </div>
    </section>
  )
}
