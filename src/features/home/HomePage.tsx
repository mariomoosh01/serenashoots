import { useT } from '../../i18n/hooks'
import About from './About'
import Credentials from './Credentials'
import FollowStrip from './FollowStrip'
import Hero from './Hero'
import Journal from './Journal'
import Newsletter from './Newsletter'
import Photography from './Photography'
import Portfolio from './Portfolio'
import Services from './Services'
import ShootingInsider from './ShootingInsider'
import SocialFeed from './SocialFeed'

/** The landing page. Sections appear in the same order as the original. */
export default function HomePage() {
  const t = useT()
  return (
    <>
      <title>{t('meta.home')}</title>
      <Hero />
      <Credentials />
      <SocialFeed />
      <About />
      <Services />
      <Portfolio />
      <Photography />
      <Journal />
      <ShootingInsider />
      <FollowStrip />
      <Newsletter />
    </>
  )
}
