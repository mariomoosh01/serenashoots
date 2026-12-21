import PageHero from '../../components/PageHero'
import { ROUTES } from '../../data/site'
import { useT } from '../../i18n/hooks'
import LocaleLink from '../../i18n/LocaleLink'

/** Shown for any path that is not a page. Not part of the original design. */
export default function NotFoundPage() {
  const t = useT()
  return (
    <>
      <title>{t('meta.notFound')}</title>
      <PageHero
        crumbs={[{ label: t('nav.home'), to: ROUTES.home }, { label: t('notFound.crumb') }]}
        tag={t('notFound.tag')}
        title={t('notFound.title')}
        lede={t('notFound.lede')}
      />
      <section>
        <div className="wrap">
          <LocaleLink className="btn btn-line" to={ROUTES.home}>
            {t('notFound.back')}
          </LocaleLink>
        </div>
      </section>
    </>
  )
}
