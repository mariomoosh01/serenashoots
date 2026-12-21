import { useLocale, useT } from '../../i18n/hooks'
import { cx } from '../../lib/cx'
import { formatDate } from '../../lib/formatDate'
import styles from './ArticleCard.module.css'
import { SCREEN_SIZE } from './data'
import type { LinkedWork } from './data'

type ArticleCardProps = {
  article: LinkedWork
  /** The large lead card: screenshot beside the text instead of above it. */
  featured?: boolean
}

/**
 * A published article: screenshot of its page in a browser frame, the
 * publication's own summary, and one link to the article. The link is
 * stretched over the card, so the whole card is clickable.
 */
export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const t = useT()
  const locale = useLocale()
  const Heading = featured ? 'h3' : 'h4'

  return (
    <article className={cx(styles.card, featured && styles.featured)}>
      <div className={styles.shot}>
        {/* Decorative browser bar; the screenshot is described by the title beside it. */}
        <div className={styles.chrome} aria-hidden="true">
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.site}>{article.site}</span>
        </div>
        <img
          src={article.screen}
          alt=""
          width={SCREEN_SIZE.width}
          height={SCREEN_SIZE.height}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={styles.body}>
        <p className={styles.meta}>
          <span className={styles.outlet}>{article.outlet}</span>
          <time dateTime={article.date}>{formatDate(article.date, locale, 'medium')}</time>
        </p>
        <Heading className={styles.title}>{article.title}</Heading>
        <p className={styles.summary}>{t(`home.work.summaries.${article.id}`)}</p>
        <a
          className={styles.readMore}
          href={article.href}
          aria-label={t('home.work.readMoreAbout', { title: article.title })}
        >
          {t('home.work.readMore')}
          <span className={styles.arrow} aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </article>
  )
}
