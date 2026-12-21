/**
 * Site-wide content and links shared by the header and footer.
 * Page-specific content belongs next to the page that uses it.
 */

/** Path of the logo in /public. Swap the file, or change this, to update it everywhere. */
export const LOGO_SRC = '/logo.svg'
export const LOGO_ALT = 'Serena Shoots badge logo'

export const SITE_NAME = 'Serena Shoots'
export const SITE_TAGLINE =
  'Serena Juchnowski \u2014 outdoor writer, competitive shooter, and photographer.'

export const CONTACT_EMAIL = 'serenajuchnowski@gmail.com'

/** Routes. Use these instead of hard-coded strings. */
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

export type NavLink = { label: string; to: string }

/** Disciplines shown in the Shooting dropdown. */
export const SHOOTING_MENU: NavLink[] = [
  { label: 'High Power', to: ROUTES.highPower },
  { label: 'Silhouette', to: `${ROUTES.shooting}#silhouette` },
  { label: 'Bullseye Pistol', to: `${ROUTES.shooting}#bullseye-pistol` },
  { label: 'Hunting', to: `${ROUTES.shooting}#hunting` },
]

export const FOOTER_SITE_LINKS: NavLink[] = [
  { label: 'Home', to: ROUTES.home },
  { label: 'About', to: '/#about' },
  { label: 'Shooting', to: ROUTES.shooting },
  { label: 'Photography', to: '/#photography' },
  { label: 'Portfolio', to: '/#work' },
  { label: 'Journal', to: '/#journal' },
]

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: 'https://serenashoots.com/privacy-policy/' },
  { label: 'Terms', href: 'https://serenashoots.com/terms-conditions/' },
]
