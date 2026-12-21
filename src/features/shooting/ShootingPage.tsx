import PageHero from '../../components/PageHero'
import SectionHead from '../../components/SectionHead'
import ServiceGrid from '../../components/ServiceGrid'
import { ROUTES } from '../../data/site'
import { useT } from '../../i18n/hooks'
import Disciplines from './Disciplines'

const HIGHLIGHTS = ['rifleman', 'presidents', 'pistol', 'coaching'] as const

export default function ShootingPage() {
  const t = useT()
  const highlights = HIGHLIGHTS.map((id) => ({
    id,
    title: t(`shooting.highlights.items.${id}.title`),
    text: t(`shooting.highlights.items.${id}.text`),
  }))

  return (
    <>
      <title>{t('meta.shooting')}</title>
      <PageHero
        crumbs={[{ label: t('nav.home'), to: ROUTES.home }, { label: t('nav.shooting') }]}
        tag={t('shooting.hero.tag')}
        title={t('shooting.hero.title')}
        lede={t('shooting.hero.lede')}
      />
      <section>
        <div className="wrap">
          <SectionHead tag={t('shooting.highlights.tag')} title={t('shooting.highlights.title')} />
          <ServiceGrid items={highlights} />
        </div>
      </section>
      <Disciplines />
    </>
  )
}
