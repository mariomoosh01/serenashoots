import PhotoSlot from '../../components/PhotoSlot'
import { PERSON_NAME } from '../../data/site'
import { useT } from '../../i18n/hooks'
import LocaleLink from '../../i18n/LocaleLink'
import { cx } from '../../lib/cx'
import styles from './Hero.module.css'

const CameraIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="3" y="6" width="18" height="13" rx="2" />
    <circle cx="12" cy="12.5" r="3.5" />
    <path d="M8 6l1.5-2h5L16 6" />
  </svg>
)

export default function Hero() {
  const t = useT()
  return (
    <section className={styles.hero} id="top">
      <PhotoSlot
        className={styles.heroPhoto}
        label={
          <>
            <CameraIcon />
            {t('home.hero.photoLabel')}
          </>
        }
      />
      <div className={styles.heroScrim} />
      <div className={styles.heroInner}>
        <div>
          <span className={styles.heroTag}>{t('home.hero.tag')}</span>
          <h1 className="display">{PERSON_NAME}</h1>
          <p className={styles.roles}>
            <span>{t('home.hero.roles.writer')}</span>
            <span>{t('home.hero.roles.shooter')}</span>
            <span>{t('home.hero.roles.hunter')}</span>
          </p>
          <p className={styles.lede}>{t('home.hero.lede')}</p>
          <div className={styles.ctaRow}>
            <LocaleLink to="/#work" className={cx('btn', 'btn-solid')}>
              {t('home.hero.readArticles')}
            </LocaleLink>
            <LocaleLink to="/#about" className={cx('btn', 'btn-outline')}>
              {t('home.hero.aboutSerena')}
            </LocaleLink>
            <LocaleLink to="#contact" className={cx('btn', 'btn-outline')}>
              {t('home.hero.workWithMe')}
            </LocaleLink>
          </div>
        </div>
      </div>
    </section>
  )
}
