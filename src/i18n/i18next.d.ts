import 'i18next'
import type { Translation } from './locales/en'

// Makes translation keys type-checked: t('home.hero.tag') compiles, a typo does not.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: Translation }
  }
}
