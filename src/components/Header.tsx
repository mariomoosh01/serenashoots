import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LOGO_ALT, LOGO_SRC, ROUTES, SHOOTING_MENU } from '../data/site'
import { cx } from '../lib/cx'
import styles from './Header.module.css'

/** Past this scroll offset the overlapping logo shrinks into the nav bar. */
const SCROLLED_AT = 60

export default function Header() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const topbarRef = useRef<HTMLDivElement>(null)

  const onHome = pathname === ROUTES.home
  const onShooting = pathname.startsWith(ROUTES.shooting)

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
    <header ref={headerRef} className={cx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.topbar} ref={topbarRef}>
        <div className={styles.topbarInner}>
          <span className={styles.topbarLabel}>Follow along</span>
          {/* TODO: the original top-bar icons all link to "#". Point them at real profiles. */}
          <div className={styles.topbarSocial}>
            <a href="#" aria-label="Serena Shoots on Instagram" title="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" aria-label="Serena Shoots on Facebook" title="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="Serena Shoots on YouTube" title="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
              </svg>
            </a>
            <a href="#" aria-label="Serena Shoots on X" title="X">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.navRow}>
        <Link
          className={styles.brand}
          to={onHome ? '/#top' : ROUTES.home}
          aria-label={onHome ? 'Serena Shoots, back to top' : 'Serena Shoots, home'}
          onClick={closeMenu}
        >
          <img src={LOGO_SRC} alt={LOGO_ALT} />
        </Link>

        <button
          className={styles.navToggle}
          aria-expanded={menuOpen}
          aria-controls="primaryNav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
        </button>

        <nav
          className={cx(styles.links, menuOpen && styles.open)}
          id="primaryNav"
          aria-label="Primary"
          onClick={closeMenu}
        >
          <Link to={onHome ? '/#top' : ROUTES.home} className={onHome ? styles.active : undefined}>
            Home
          </Link>
          <Link to="/#about">About</Link>
          <Link to="/#work">Portfolio</Link>
          <div className={styles.dd}>
            <Link to={ROUTES.shooting} className={onShooting ? styles.active : undefined}>
              Shooting
            </Link>
            <div className={styles.ddMenu}>
              {SHOOTING_MENU.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/#journal">Journal</Link>
          {/* The footer (id="contact") is on every page, so this stays on the current route. */}
          <Link to="#contact">Contact</Link>
        </nav>

        <Link className={styles.navCta} to="/#subscribe">
          Subscribe
        </Link>
      </div>
    </header>
  )
}
