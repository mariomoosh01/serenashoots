import { SOCIAL } from '../../data/site'
import { useT } from '../../i18n/hooks'
import styles from './FollowStrip.module.css'

/** Dark strip inviting visitors to follow on social networks. */
export default function FollowStrip() {
  const t = useT()
  return (
    <div className={styles.follow}>
      <div className="wrap">
        <div>
          <h2 className="display">{t('home.follow.title')}</h2>
          <p>{t('home.follow.text')}</p>
        </div>
        <div className={styles.followHandles}>
          <a href={SOCIAL.instagram}>Instagram</a>
          <a href={SOCIAL.facebook}>Facebook</a>
          <a href={SOCIAL.linkedin}>LinkedIn</a>
        </div>
      </div>
    </div>
  )
}
