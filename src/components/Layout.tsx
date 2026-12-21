import { Outlet } from 'react-router-dom'
import LocaleProvider from '../i18n/LocaleProvider'
import type { Locale } from '../i18n/locales'
import ErrorBoundary from './ErrorBoundary'
import Footer from './Footer'
import Header from './Header'
import ScrollManager from './ScrollManager'

type LayoutProps = {
  /** Language of every route rendered inside this layout. */
  locale: Locale
}

/** Shell shared by every page: sticky header, routed page content, footer. */
export default function Layout({ locale }: LayoutProps) {
  return (
    <LocaleProvider locale={locale}>
      <ScrollManager />
      <Header />
      <main>
        {/* A page that throws shows a message here; the header and footer keep working. */}
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </LocaleProvider>
  )
}
