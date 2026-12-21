import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { ROUTES } from '../data/site'

export default function NotFound() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'Not found' }]}
        tag="404"
        title="Page not found"
        lede="That page does not exist. It may have moved, or the link may be wrong."
      />
      <section>
        <div className="wrap">
          <Link className="btn btn-line" to={ROUTES.home}>
            Back to home
          </Link>
        </div>
      </section>
    </>
  )
}
