import { Link } from 'react-router-dom'
import PhotoSlot from '../components/PhotoSlot'
import PortingNotice from '../components/PortingNotice'
import styles from './Home.module.css'

/** Home page sections of the original index.html that are not ported yet, in page order. */
const REMAINING = [
  'Credentials strip (2019 / 3x / 350+ / 8+)',
  'Social feed (#social)',
  'About (#about)',
  'Services (#services)',
  'Published portfolio (#work)',
  'Photography showcase (#photography)',
  'Journal (#journal)',
  'Latest from Shooting Insider (#shooting-insider)',
  'Follow strip',
  'Newsletter signup (#subscribe)',
]

const CameraIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="3" y="6" width="18" height="13" rx="2" />
    <circle cx="12" cy="12.5" r="3.5" />
    <path d="M8 6l1.5-2h5L16 6" />
  </svg>
)

export default function Home() {
  return (
    <>
      <section className={styles.hero} id="top">
        <PhotoSlot
          className={styles.heroPhoto}
          label={
            <>
              <CameraIcon />
              Hero photo goes here
            </>
          }
        />
        <div className={styles.heroScrim} />
        <div className={styles.heroInner}>
          <div>
            <span className={styles.heroTag}>Field-Tested</span>
            <h1 className="display">Serena Juchnowski</h1>
            <p className={styles.roles}>
              <span>Outdoor Writer</span>
              <span>Competitive Shooter</span>
              <span>Hunter</span>
            </p>
            <p className={styles.lede}>
              Stories, field experience, and gear insights from the firing line to the backcountry.
            </p>
            <div className={styles.ctaRow}>
              <Link to="/#work" className="btn btn-solid">
                Read Articles
              </Link>
              <Link to="/#about" className="btn btn-outline">
                About Serena
              </Link>
              <Link to="#contact" className="btn btn-outline">
                Work With Me
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PortingNotice remaining={REMAINING} />
    </>
  )
}
