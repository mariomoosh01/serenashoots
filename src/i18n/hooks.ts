import { use } from 'react'
import { useTranslation } from 'react-i18next'
import i18n from './i18n'
import { LocaleContext } from './LocaleContext'
import type { Locale } from './locales'

/** The language of the current route. */
export function useLocale(): Locale {
  return use(LocaleContext)
}

/**
 * Returns the translate function for the current route's language.
 *
 *   const t = useT()
 *   t('home.hero.tag')                       // 'Field-Tested'
 *   t('footer.copyright', { year: 2026 })    // interpolation
 *
 * Keys are type-checked against `locales/en.ts`.
 */
export function useT() {
  const locale = useLocale()
  return useTranslation('translation', { i18n, lng: locale }).t
}
