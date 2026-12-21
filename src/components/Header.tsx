import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { DISCIPLINES, LOGO_SRC, ROUTES } from '../data/site'
import { useT } from '../i18n/hooks'
import LocaleLink from '../i18n/LocaleLink'
import { stripLocale } from '../i18n/locales'
import { cx } from '../lib/cx'
import styles from './Header.module.css'
import LanguageSwitcher from './LanguageSwitcher'
import TopBarSocial from './TopBarSocial'

/** Past this scroll offset the overlapping logo shrinks into the nav bar. */
const SCROLLED_AT = 60

export default function Header() {
  const t = useT()
  const path = stripLocale(useLocation().pathname)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const topbarRef = useRef<HTMLDivElement>(null)

  const onHome = path === ROUTES.home
  const onShooting = path.startsWith(ROUTES.shooting)
  const homeTarget = onHome ? '/#top' : ROUTES.home

  // The logo is positioned just below the top bar, so the CSS needs its height.
  useEffect(() => {
    const measure = () => {
      if (headerRef.current && topbarRef.current) {
        headerRef.current.style.setProperty('--topbar-h', `${topbarRef.current.offsetHeight}px`)
      }
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLLED_AT)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header ref={headerRef} className={cx(styles.header, scrolled && styles.scrolled, menuOpen && styles.menuOpen)}>
      <div className={styles.topbar} ref={topbarRef}>
        <div className={styles.topbarInner}>
          <span className={styles.topbarLabel}>{t('header.followAlong')}</span>
          <div className={styles.topbarRight}>
            <TopBarSocial className={styles.topbarSocial} />
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <div className={styles.navRow}>
        <LocaleLink
          className={styles.brand}
          to={homeTarget}
          aria-label={onHome ? t('header.brandTop') : t('header.brandHome')}
          onClick={closeMenu}
        >
          <img src={LOGO_SRC} alt={t('common.logoAlt')} />
        </LocaleLink>

        <button
          className={styles.navToggle}
          aria-expanded={menuOpen}
          aria-controls="primaryNav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {t('header.menu')}
        </button>

        <nav
          className={cx(styles.links, menuOpen && styles.open)}
          id="primaryNav"
          aria-label={t('header.primaryNav')}
          onClick={closeMenu}
        >
          <LocaleLink to={homeTarget} className={onHome ? styles.active : undefined}>
            {t('nav.home')}
          </LocaleLink>
          <LocaleLink to="/#about">{t('nav.about')}</LocaleLink>
          <LocaleLink to="/#work">{t('nav.portfolio')}</LocaleLink>
          <div className={styles.dd}>
            <LocaleLink to={ROUTES.shooting} className={onShooting ? styles.active : undefined}>
              {t('nav.shooting')}
            </LocaleLink>
            <div className={styles.ddMenu}>
              {DISCIPLINES.map((item) => (
                <LocaleLink key={item.key} to={item.to}>
                  {t(`disciplines.${item.key}`)}
                </LocaleLink>
              ))}
            </div>
          </div>
          <LocaleLink to="/#journal">{t('nav.journal')}</LocaleLink>
          {/* The footer (id="contact") is on every page, so this stays on the current route. */}
          <LocaleLink to="#contact">{t('nav.contact')}</LocaleLink>
        </nav>

        <LocaleLink className={styles.navCta} to="/#subscribe">
          {t('nav.subscribe')}
        </LocaleLink>
      </div>
    </header>
  )
}
