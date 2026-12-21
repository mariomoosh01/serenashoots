import { Link, useLocation } from 'react-router-dom'
import { useLocale, useT } from '../i18n/hooks'
import { LOCALES, LOCALE_LABEL, LOCALE_NAME, localizePath, stripLocale } from '../i18n/locales'
import styles from './LanguageSwitcher.module.css'

/** Links to the current page in each language. The current language is plain text. */
export default function LanguageSwitcher() {
  const t = useT()
  const current = useLocale()
  const { pathname, hash } = useLocation()
  const path = stripLocale(pathname)

  return (
    <div className={styles.switcher} role="group" aria-label={t('header.language')}>
      {LOCALES.map((locale) =>
        locale === current ? (
          <span key={locale} className={styles.current} aria-current="true" title={LOCALE_NAME[locale]}>
            {LOCALE_LABEL[locale]}
          </span>
        ) : (
          <Link
            key={locale}
            to={`${localizePath(path, locale)}${hash}`}
            lang={locale}
            hrefLang={locale}
            aria-label={LOCALE_NAME[locale]}
            title={LOCALE_NAME[locale]}
          >
            {LOCALE_LABEL[locale]}
          </Link>
        ),
      )}
    </div>
  )
}
