import { useLocation } from 'react-router-dom'
import { CONTACT_EMAIL, LEGAL, LOGO_SRC, ROUTES, SITE_NAME, SOCIAL } from '../data/site'
import { useT } from '../i18n/hooks'
import LocaleLink from '../i18n/LocaleLink'
import { stripLocale } from '../i18n/locales'
import styles from './Footer.module.css'

/** Evaluated once at load so the component stays pure. */
const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const t = useT()
  const onHome = stripLocale(useLocation().pathname) === ROUTES.home

  return (
    <footer id="contact" className={styles.footer}>
      <div className="wrap">
        <div className={styles.footTop}>
          <div>
            <div className={styles.footBrand}>
              <img src={LOGO_SRC} alt={t('common.logoAlt')} />
              <span className={styles.name}>{SITE_NAME}</span>
            </div>
            <p className={styles.footTag}>{t('footer.tagline')}</p>
          </div>
          <div className={styles.footLinks}>
            <div className={styles.footCol}>
              <h5>{t('footer.site')}</h5>
              <ul>
                <li>
                  <LocaleLink to={onHome ? '/#top' : ROUTES.home}>{t('nav.home')}</LocaleLink>
                </li>
                <li>
                  <LocaleLink to="/#about">{t('nav.about')}</LocaleLink>
                </li>
                {/* As in the original: the home page footer has no Shooting link, the sub pages do. */}
                {!onHome && (
                  <li>
                    <LocaleLink to={ROUTES.shooting}>{t('nav.shooting')}</LocaleLink>
                  </li>
                )}
                <li>
                  <LocaleLink to="/#photography">{t('nav.photography')}</LocaleLink>
                </li>
                <li>
                  <LocaleLink to="/#work">{t('nav.portfolio')}</LocaleLink>
                </li>
                <li>
                  <LocaleLink to="/#journal">{t('nav.journal')}</LocaleLink>
                </li>
              </ul>
            </div>
            <div className={styles.footCol}>
              <h5>{t('footer.workWithMe')}</h5>
              <ul>
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{t('footer.email')}</a>
                </li>
                <li>
                  <LocaleLink to="/#work">{t('footer.sponsorships')}</LocaleLink>
                </li>
              </ul>
            </div>
            <div className={styles.footCol}>
              <h5>{t('footer.legal')}</h5>
              <ul>
                <li>
                  <a href={LEGAL.privacy}>{t('footer.privacy')}</a>
                </li>
                <li>
                  <a href={LEGAL.terms}>{t('footer.terms')}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className={styles.footBottom}>
          <span>{t('footer.copyright', { year: CURRENT_YEAR })}</span>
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
