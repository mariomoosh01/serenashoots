/** Supported languages. The first one is the default and has no URL prefix. */
export const LOCALES = ['en', 'es'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'

/** Label shown in the language switcher. */
export const LOCALE_LABEL: Record<Locale, string> = { en: 'EN', es: 'ES' }

/** Language name in that language, for screen readers. */
export const LOCALE_NAME: Record<Locale, string> = { en: 'English', es: 'Español' }

/** BCP 47 tag used for date formatting. */
export const LOCALE_TAG: Record<Locale, string> = { en: 'en-US', es: 'es' }

/** URL prefix for a locale: '' for the default, '/es' for Spanish. */
export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '' : `/${locale}`
}

/**
 * Removes a locale prefix from a pathname.
 *   '/es/shooting' -> '/shooting',  '/es' -> '/',  '/shooting' -> '/shooting'
 */
export function stripLocale(pathname: string): string {
  for (const locale of LOCALES) {
    const prefix = localePrefix(locale)
    if (!prefix) continue
    if (pathname === prefix) return '/'
    if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length)
  }
  return pathname
}

/**
 * Adds the locale prefix to an app path. Paths that are only a hash
 * ('#contact') stay relative to the current page and are returned unchanged.
 *   ('/shooting', 'es') -> '/es/shooting',  ('/#about', 'es') -> '/es/#about'
 */
export function localizePath(to: string, locale: Locale): string {
  if (!to.startsWith('/')) return to
  const prefix = localePrefix(locale)
  if (!prefix) return to
  return to === '/' ? prefix : `${prefix}${to}`
}
