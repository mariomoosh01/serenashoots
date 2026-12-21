import type { FormEvent } from 'react'
import PhotoSlot from '../../components/PhotoSlot'
import { useT } from '../../i18n/hooks'
import { NEWSLETTER_PHOTO_COUNT } from './data'
import styles from './Newsletter.module.css'

/**
 * Newsletter signup. As in the original, the form is a mock-up: submitting
 * does nothing yet because no mailing service is connected (see docs/STATUS.md).
 */
export default function Newsletter() {
  const t = useT()
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <div className={styles.newsletter} id="subscribe">
      <div className={styles.inner}>
        <div className={styles.newsletterCopy}>
          <h2 className="display">{t('home.newsletter.title')}</h2>
          <p>{t('home.newsletter.text')}</p>
          <form className={styles.subForm} onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder={t('home.newsletter.placeholder')}
              aria-label={t('home.newsletter.emailLabel')}
            />
            <button type="submit" className="btn btn-solid" style={{ border: 'none', cursor: 'pointer' }}>
              {t('home.newsletter.submit')}
            </button>
          </form>
        </div>
        <div className={styles.newsletterPhotos}>
          {Array.from({ length: NEWSLETTER_PHOTO_COUNT }, (_, i) => (
            <PhotoSlot key={i} className={styles.photo} labelSize={10} />
          ))}
        </div>
      </div>
    </div>
  )
}
