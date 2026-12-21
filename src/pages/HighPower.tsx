import PageHero from '../components/PageHero'
import PortingNotice from '../components/PortingNotice'
import { ROUTES } from '../data/site'

/** Sections of the original high-power.html that are not ported yet, in page order. */
const REMAINING = [
  'Stat row (2019 / 3x / CMP)',
  'My story: On the line',
  'Photos: From the Firing Line',
]

export default function HighPower() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Home', to: ROUTES.home },
          { label: 'Shooting', to: ROUTES.shooting },
          { label: 'High Power' },
        ]}
        tag="Service Rifle & Long Range"
        title="High Power"
        lede={'Service Rifle and Long Range competition, from the 200\u2011yard standing line to the long\u2011range firing line.'}
      />
      <PortingNotice remaining={REMAINING} />
    </>
  )
}
