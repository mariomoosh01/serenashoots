import PageHero from '../components/PageHero'
import PortingNotice from '../components/PortingNotice'
import { ROUTES } from '../data/site'

/** Sections of the original shooting.html that are not ported yet, in page order. */
const REMAINING = [
  'Highlights (competition record)',
  'Disciplines grid (#high-power, #silhouette, #bullseye-pistol, #hunting)',
]

export default function Shooting() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Shooting' }]}
        tag="On the firing line"
        title="Shooting"
        lede="Competing in Service Rifle, Long Range, and silhouette, and chasing the Distinguished Pistol Shot Badge."
      />
      <PortingNotice remaining={REMAINING} />
    </>
  )
}
