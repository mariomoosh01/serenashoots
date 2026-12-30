import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import QueryProvider from './lib/QueryProvider'
import { ROUTES } from './data/site'
import HomePage from './features/home/HomePage'
import NotFoundPage from './features/not-found/NotFoundPage'
import HighPowerPage from './features/shooting/HighPowerPage'
import ShootingPage from './features/shooting/ShootingPage'
import { LOCALES, localePrefix } from './i18n/locales'

/**
 * The same pages are mounted once per language: English at the root and every
 * other language under its prefix (`/es`, `/es/shooting`, ...).
 */
export default function App() {
  return (
    <QueryProvider>
      <Routes>
        {LOCALES.map((locale) => (
          <Route key={locale} path={localePrefix(locale) || '/'} element={<Layout locale={locale} />}>
            <Route index element={<HomePage />} />
            <Route path={ROUTES.shooting.slice(1)} element={<ShootingPage />} />
            <Route path={ROUTES.highPower.slice(1)} element={<HighPowerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        ))}
      </Routes>
    </QueryProvider>
  )
}
