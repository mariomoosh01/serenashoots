import { createContext } from 'react'
import { DEFAULT_LOCALE } from './locales'
import type { Locale } from './locales'

/** The language of the current route. Provided by LocaleProvider. */
export const LocaleContext = createContext<Locale>(DEFAULT_LOCALE)
