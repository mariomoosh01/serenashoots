import PhotoSlot from '../../components/PhotoSlot'
import SectionHead from '../../components/SectionHead'
import { ROUTES } from '../../data/site'
import { useT } from '../../i18n/hooks'
import LocaleLink from '../../i18n/LocaleLink'
import { cx } from '../../lib/cx'
import styles from './Story.module.css'

/** "My story" on the High Power page. The paragraph is placeholder copy from the original. */
export default function Story() {
  const t = useT()
  return (
    <section className="band-warm">
      <div className={cx('wrap', styles.twoCol)}>
        <div>
          <SectionHead
            tag={t('highPower.story.tag')}
            title={t('highPower.story.title')}
            style={{ marginBottom: 24 }}
          />
          <p>{t('highPower.story.text')}</p>
          <LocaleLink className="btn btn-line" to={ROUTES.shooting}>
            {t('highPower.story.back')}
          </LocaleLink>
        </div>
        <PhotoSlot className={styles.photo} />
      </div>
    </section>
  )
}
