import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { ROUTES } from './data/site'
import HighPower from './pages/HighPower'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Shooting from './pages/Shooting'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={ROUTES.home} element={<Home />} />
        <Route path={ROUTES.shooting} element={<Shooting />} />
        <Route path={ROUTES.highPower} element={<HighPower />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
