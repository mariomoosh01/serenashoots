import { Fragment } from 'react'
import LocaleLink from '../i18n/LocaleLink'
import styles from './PageHero.module.css'

type Crumb = { label: string; to?: string }

type PageHeroProps = {
  /** Breadcrumb trail. The last item is the current page and has no link. */
  crumbs: Crumb[]
  tag: string
  title: string
  lede: string
}

/** Dark banner at the top of every sub page (Shooting, High Power, ...). */
export default function PageHero({ crumbs, tag, title, lede }: PageHeroProps) {
  return (
    <section className={styles.pageHero}>
      <div className="wrap">
        <div className={styles.crumbs}>
          {crumbs.map((crumb, i) => (
            <Fragment key={crumb.label}>
              {i > 0 && <span>/</span>}
              {crumb.to ? <LocaleLink to={crumb.to}>{crumb.label}</LocaleLink> : crumb.label}
            </Fragment>
          ))}
        </div>
        <span className="tag">{tag}</span>
        <h1 className="display">{title}</h1>
        <p className={styles.lede}>{lede}</p>
      </div>
    </section>
  )
}
