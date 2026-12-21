import PhotoSlot from '../../components/PhotoSlot'
import RepRow from '../../components/RepRow'
import SectionHead from '../../components/SectionHead'
import { useT } from '../../i18n/hooks'
import LocaleLink from '../../i18n/LocaleLink'
import { cx } from '../../lib/cx'
import styles from './About.module.css'
import { SPONSORS } from './data'

export default function About() {
  const t = useT()
  return (
    <section id="about" className="band-warm">
      <div className={cx('wrap', styles.aboutGrid)}>
        <div className={styles.aboutPhotos}>
          <PhotoSlot className={styles.photo} />
        </div>
        <div className={styles.aboutCopy}>
          <SectionHead tag={t('home.about.tag')} title={t('home.about.title')} style={{ marginBottom: 24 }} />
          <p>{t('home.about.p1')}</p>
          <p>{t('home.about.p2')}</p>
          <RepRow label={t('home.about.representing')} names={SPONSORS} />
          <LocaleLink className="btn btn-line" to="/#work" style={{ marginTop: 28, display: 'inline-block' }}>
            {t('home.about.readBio')}
          </LocaleLink>
        </div>
      </div>
    </section>
  )
}
