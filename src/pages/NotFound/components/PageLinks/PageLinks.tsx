import type { Page } from '@/hooks/useHashRoute'
import { hrefFor, FOOTER_ITEMS } from '@/config/nav'
import Icon from '@/components/ui/Icon'
import { useUi } from '@/i18n/useLocale'
import s from './PageLinks.module.scss'

interface PageLinksProps {
  pages: Page[] // 順序即顯示順序
}

// 404 頁的出口，列出有內容的頁面
// 首頁只顯示說明，不接 HOME 的 label
export default function PageLinks({ pages }: PageLinksProps) {
  const ui = useUi()

  return (
    <nav className={s.links} aria-label={ui.notFound.linksAria}>
      {pages.map((page) => {
        const item = FOOTER_ITEMS.find((i) => i.page === page)
        const caption = ui.nav[page].caption

        return (
          <a className={s.link} key={page} href={hrefFor(page)}>
            {page === 'home' ? caption : `${item?.label} · ${caption}`}
            <Icon name="next" />
          </a>
        )
      })}
    </nav>
  )
}
