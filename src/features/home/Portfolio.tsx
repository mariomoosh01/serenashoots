import RepRow from '../../components/RepRow'
import SectionHead from '../../components/SectionHead'
import { useT } from '../../i18n/hooks'
import ArticleCard from './ArticleCard'
import { ALSO_PUBLISHED_IN, PUBLISHED_WORK, UNLINKED_WORK } from './data'
import styles from './Portfolio.module.css'

/**
 * Published portfolio: the newest article as a large featured card, the rest
 * as a grid, then articles that have no public link as plain cards.
 * Titles stay in the language they were published in.
 */
export default function Portfolio() {
  const t = useT()
  const [featured, ...rest] = PUBLISHED_WORK

  return (
    <section id="work">
      <div className="wrap">
        <SectionHead tag={t('home.work.tag')} title={t('home.work.title')} sub={t('home.work.sub')} />
        {featured && <ArticleCard article={featured} featured />}
        <div className={styles.grid}>
          {rest.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        <ul className={styles.unlinked}>
          {UNLINKED_WORK.map((item) => (
            <li key={item.title}>
              <span className={styles.outlet}>{item.outlet}</span>
              <h4>{item.title}</h4>
            </li>
          ))}
        </ul>
        <RepRow label={t('home.work.alsoIn')} names={ALSO_PUBLISHED_IN} />
      </div>
    </section>
  )
}
