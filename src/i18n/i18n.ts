import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en'
import es from './locales/es'
import { DEFAULT_LOCALE } from './locales'

/**
 * The i18next instance. Nothing outside `src/i18n/` imports i18next or
 * react-i18next directly; components use `useT()` and `useLocale()`.
 *
 * The active language is not global state here: it comes from the URL
 * (see LocaleProvider) and is passed to each lookup.
 */
const i18n = i18next.createInstance()

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: DEFAULT_LOCALE,
  fallbackLng: DEFAULT_LOCALE,
  // React already escapes text; escaping twice would show entities on screen.
  interpolation: { escapeValue: false },
  initAsync: false,
})

export default i18n
