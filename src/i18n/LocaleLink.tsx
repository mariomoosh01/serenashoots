import { Link } from 'react-router-dom'
import type { ComponentProps } from 'react'
import { useLocale } from './hooks'
import { localizePath } from './locales'

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, 'to'> & {
  /** App path without a language prefix: '/shooting', '/#about' or '#contact'. */
  to: string
}

/**
 * `<Link>` that keeps the visitor in their current language. Use it for every
 * internal link; write paths as if the site were English-only.
 */
export default function LocaleLink({ to, ...rest }: LocaleLinkProps) {
  const locale = useLocale()
  return <Link to={localizePath(to, locale)} {...rest} />
}
