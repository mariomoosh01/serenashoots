import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import ScrollManager from './ScrollManager'

/** Shell shared by every page: sticky header, routed page content, footer. */
export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
