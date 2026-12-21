import { LOCALE_TAG } from '../i18n/locales'
import type { Locale } from '../i18n/locales'

/** 'long': March 24, 2022 · 'medium': Oct 19, 2023 · 'month': Mar 2022 */
export type DateStyle = 'long' | 'medium' | 'month'

const OPTIONS: Record<DateStyle, Intl.DateTimeFormatOptions> = {
  long: { year: 'numeric', month: 'long', day: 'numeric' },
  medium: { year: 'numeric', month: 'short', day: 'numeric' },
  month: { year: 'numeric', month: 'short' },
}

/**
 * Formats an ISO date ('2022-03-24', or '2022-03' for the 'month' style) in the
 * given language. Dates are treated as UTC so the output does not depend on
 * the visitor's time zone.
 */
export function formatDate(iso: string, locale: Locale, style: DateStyle): string {
  const date = new Date(iso.length === 7 ? `${iso}-01` : iso)
  return new Intl.DateTimeFormat(LOCALE_TAG[locale], { ...OPTIONS[style], timeZone: 'UTC' }).format(date)
}
