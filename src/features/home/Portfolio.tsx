import RepRow from '../../components/RepRow'
import SectionHead from '../../components/SectionHead'
import { useT } from '../../i18n/hooks'
import { ALSO_PUBLISHED_IN, PUBLISHED_WORK } from './data'
import styles from './Portfolio.module.css'

/** List of published articles. Titles stay in the language they were published in. */
export default function Portfolio() {
  const t = useT()
  return (
    <section id="work">
      <div className="wrap">
        <SectionHead tag={t('home.work.tag')} title={t('home.work.title')} sub={t('home.work.sub')} />
        <ul className={styles.workList}>
          {PUBLISHED_WORK.map((item) => (
            <li key={item.title}>
              <span className={styles.outlet}>{item.outlet}</span>
              <a href={item.href}>
                <h4>{item.title}</h4>
              </a>
              <span className={styles.readLink}>{t('home.work.read')}</span>
            </li>
          ))}
        </ul>
        <RepRow label={t('home.work.alsoIn')} names={ALSO_PUBLISHED_IN} />
      </div>
    </section>
  )
}
