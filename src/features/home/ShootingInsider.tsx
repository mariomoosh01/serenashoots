import PhotoSlot from '../../components/PhotoSlot'
import SectionHead from '../../components/SectionHead'
import { useLocale, useT } from '../../i18n/hooks'
import { formatDate } from '../../lib/formatDate'
import { INSIDER_AUTHOR_URL, INSIDER_POSTS } from './data'
import styles from './ShootingInsider.module.css'

/** Latest posts on Shooting Insider, the site Serena co-owns. */
export default function ShootingInsider() {
  const t = useT()
  const locale = useLocale()
  return (
    <section id="shooting-insider" className="band-warm">
      <div className="wrap">
        <div className={styles.siHead}>
          <SectionHead tag={t('home.insider.tag')} title={t('home.insider.title')} sub={t('home.insider.sub')} />
          <a className="btn btn-line" href={INSIDER_AUTHOR_URL}>
            {t('home.insider.allPosts')}
          </a>
        </div>
        <div className={styles.siGrid}>
          {INSIDER_POSTS.map((post) => (
            <a key={post.href} className={styles.siCard} href={post.href}>
              <PhotoSlot className={styles.photo} labelSize={11} />
              <span className={styles.date}>{formatDate(post.date, locale, 'medium')}</span>
              <h4>{post.title}</h4>
            </a>
          ))}
        </div>
        <p className={styles.siNote}>{t('home.insider.note')}</p>
      </div>
    </section>
  )
}
