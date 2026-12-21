import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { LocaleContext } from './LocaleContext'
import type { Locale } from './locales'

type LocaleProviderProps = {
  locale: Locale
  children: ReactNode
}

/**
 * Sets the language for everything inside it. The route decides the locale
 * (`/` is English, `/es` is Spanish), so the URL is the single source of truth.
 */
export default function LocaleProvider({ locale, children }: LocaleProviderProps) {
  // <html lang> lives outside React, so it is synchronised in an effect.
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return <LocaleContext value={locale}>{children}</LocaleContext>
}
