import SectionHead from '../../components/SectionHead'
import { DISCIPLINES, ROUTES } from '../../data/site'
import { useT } from '../../i18n/hooks'
import LocaleLink from '../../i18n/LocaleLink'
import styles from './Disciplines.module.css'

/** Cards for the four disciplines. Each card's `id` is a target of the Shooting dropdown. */
export default function Disciplines() {
  const t = useT()
  return (
    <section className="band-warm">
      <div className="wrap">
        <SectionHead
          tag={t('shooting.disciplines.tag')}
          title={t('shooting.disciplines.title')}
          sub={t('shooting.disciplines.sub')}
        />
        <div className={styles.discGrid}>
          {DISCIPLINES.map(({ key, id }) => (
            <div key={key} className={styles.disc} id={id}>
              <div className={styles.stitle}>{t(`disciplines.${key}`)}</div>
              <p>{t(`shooting.disciplines.items.${key}`)}</p>
              {key === 'highPower' ? (
                <LocaleLink className={styles.readLink} to={ROUTES.highPower}>
                  {t('shooting.disciplines.openHighPower')}
                </LocaleLink>
              ) : (
                <span className={styles.soon}>{t('shooting.disciplines.comingSoon')}</span>
              )}
            </div>
          ))}
        </div>
        <p className="note">{t('shooting.disciplines.note')}</p>
      </div>
    </section>
  )
}
