import PhotoSlot from '../../components/PhotoSlot'
import SectionHead from '../../components/SectionHead'
import { INSTAGRAM_HANDLE, SOCIAL } from '../../data/site'
import { useT } from '../../i18n/hooks'
import { FEED_TILE_COUNT } from './data'
import styles from './SocialFeed.module.css'

/** Preview of the social feed. Static placeholders until a real feed is connected. */
export default function SocialFeed() {
  const t = useT()
  return (
    <section id="social">
      <div className="wrap">
        <div className={styles.feedHead}>
          <SectionHead tag={t('home.social.tag')} title={t('home.social.title')} sub={t('home.social.sub')} />
          <div className={styles.feedLinks}>
            <a className="btn btn-line" href={SOCIAL.instagram}>
              Instagram
            </a>
            <a className="btn btn-line" href={SOCIAL.facebook}>
              Facebook
            </a>
          </div>
        </div>
        <div className={styles.feedGrid}>
          {Array.from({ length: FEED_TILE_COUNT }, (_, i) => (
            <a key={i} className={styles.feedTile} href={SOCIAL.instagram}>
              <PhotoSlot className={styles.photo} labelSize={10} label={t('home.social.tileLabel')} />
              <div className={styles.feedMeta}>{INSTAGRAM_HANDLE}</div>
            </a>
          ))}
        </div>
        <p className={styles.feedNote}>{t('home.social.note')}</p>
      </div>
    </section>
  )
}
