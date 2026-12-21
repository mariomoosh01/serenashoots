import PhotoSlot from '../../components/PhotoSlot'
import SectionHead from '../../components/SectionHead'
import { useLocale, useT } from '../../i18n/hooks'
import { formatDate } from '../../lib/formatDate'
import { JOURNAL_FEATURE, JOURNAL_POSTS } from './data'
import styles from './Journal.module.css'

export default function Journal() {
  const t = useT()
  const locale = useLocale()
  return (
    <section id="journal">
      <div className="wrap">
        <SectionHead tag={t('home.journal.tag')} title={t('home.journal.title')} sub={t('home.journal.sub')} />
        <div className={styles.journalGrid}>
          <div className={styles.journalFeature}>
            <PhotoSlot className={styles.photo} labelSize={11} />
            <span className={styles.date}>
              {t('home.journal.readTime', {
                date: formatDate(JOURNAL_FEATURE.date, locale, 'long'),
                minutes: JOURNAL_FEATURE.minutes,
              })}
            </span>
            <h3>{JOURNAL_FEATURE.title}</h3>
            <p>{t('home.journal.featureExcerpt')}</p>
            <a className={styles.readLink} href={JOURNAL_FEATURE.href}>
              {t('home.journal.continueReading')}
            </a>
          </div>
          <ul className={styles.journalList}>
            {JOURNAL_POSTS.map((post) => (
              <li key={post.href}>
                <a href={post.href}>
                  <span className={styles.date}>{formatDate(post.month, locale, 'month')}</span>
                  <h4>{post.title}</h4>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
