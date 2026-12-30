/**
 * Site-wide facts shared by the header, footer and pages: routes, links and
 * names that are the same in every language. Translatable text lives in
 * `src/i18n/locales/`.
 */

/** Path of the logo in /public. Swap the file, or change this, to update it everywhere. */
export const LOGO_SRC = '/logo.png'

export const SITE_NAME = 'Serena Shoots'
export const PERSON_NAME = 'Serena Juchnowski'
export const CONTACT_EMAIL = 'serenajuchnowski@gmail.com'
export const INSTAGRAM_HANDLE = '@serena_shoots'
export const FACEBOOK_HANDLE = '@serenajshoots'

/**
 * Paths served by the backend (the serenashoots-api repository). They are same-origin:
 * Netlify proxies `/api/*` in production and Vite does in development.
 */
export const API = {
  feed: '/api/feed',
  feedMedia: '/api/feed/media/',
} as const

/** App routes, without a language prefix. Link to them with `<LocaleLink>`. */
export const ROUTES = {
  home: '/',
  shooting: '/shooting',
  highPower: '/shooting/high-power',
} as const

export const SOCIAL = {
  instagram: 'https://www.instagram.com/serena_shoots/',
  facebook: 'https://www.facebook.com/serenajshoots',
  linkedin: 'https://www.linkedin.com/in/serena-juchnowski-8b9066165',
} as const

export const LEGAL = {
  privacy: 'https://serenashoots.com/privacy-policy/',
  terms: 'https://serenashoots.com/terms-conditions/',
} as const

/** The four shooting disciplines, in menu order. `id` is also the anchor on the Shooting page. */
export const DISCIPLINES = [
  { key: 'highPower', id: 'high-power', to: ROUTES.highPower },
  { key: 'silhouette', id: 'silhouette', to: `${ROUTES.shooting}#silhouette` },
  { key: 'bullseyePistol', id: 'bullseye-pistol', to: `${ROUTES.shooting}#bullseye-pistol` },
  { key: 'hunting', id: 'hunting', to: `${ROUTES.shooting}#hunting` },
] as const
