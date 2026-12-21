import { Link } from 'react-router-dom'
import {
  CONTACT_EMAIL,
  FOOTER_SITE_LINKS,
  LEGAL_LINKS,
  LOGO_ALT,
  LOGO_SRC,
  SITE_NAME,
  SITE_TAGLINE,
  SOCIAL,
} from '../data/site'
import styles from './Footer.module.css'

/** Evaluated once at load so the component stays pure. */
const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className="wrap">
        <div className={styles.footTop}>
          <div>
            <div className={styles.footBrand}>
              <img src={LOGO_SRC} alt={LOGO_ALT} />
              <span className={styles.name}>{SITE_NAME}</span>
            </div>
            <p className={styles.footTag}>{SITE_TAGLINE}</p>
          </div>
          <div className={styles.footLinks}>
            <div className={styles.footCol}>
              <h5>Site</h5>
              <ul>
                {FOOTER_SITE_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.footCol}>
              <h5>Work with me</h5>
              <ul>
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
                </li>
                <li>
                  <Link to="/#work">Sponsorships</Link>
                </li>
              </ul>
            </div>
            <div className={styles.footCol}>
              <h5>Legal</h5>
              <ul>
                {LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className={styles.footBottom}>
          <span>
            &copy; {CURRENT_YEAR} {SITE_NAME}. All rights reserved.
          </span>
          <div className={styles.social}>
            <a href={SOCIAL.instagram} aria-label="Instagram">
              IG
            </a>
            <a href={SOCIAL.facebook} aria-label="Facebook">
              FB
            </a>
            <a href={SOCIAL.linkedin} aria-label="LinkedIn">
              in
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
