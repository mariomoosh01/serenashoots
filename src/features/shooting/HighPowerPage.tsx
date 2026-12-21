import PageHero from '../../components/PageHero'
import PhotoGrid from '../../components/PhotoGrid'
import SectionHead from '../../components/SectionHead'
import { ROUTES } from '../../data/site'
import { useT } from '../../i18n/hooks'
import StatRow from './StatRow'
import Story from './Story'

/** Figures are the same in every language; only the captions are translated. */
const STATS = [
  { id: 'rifleman', num: '2019' },
  { id: 'presidents', num: '3×' },
  { id: 'record', num: 'CMP' },
] as const

export default function HighPowerPage() {
  const t = useT()
  const stats = STATS.map(({ id, num }) => ({ id, num, text: t(`highPower.stats.${id}`) }))

  return (
    <>
      <title>{t('meta.highPower')}</title>
      <PageHero
        crumbs={[
          { label: t('nav.home'), to: ROUTES.home },
          { label: t('nav.shooting'), to: ROUTES.shooting },
          { label: t('disciplines.highPower') },
        ]}
        tag={t('highPower.hero.tag')}
        title={t('disciplines.highPower')}
        lede={t('highPower.hero.lede')}
      />
      <section>
        <div className="wrap">
          <StatRow items={stats} />
        </div>
      </section>
      <Story />
      <section>
        <div className="wrap">
          <SectionHead
            tag={t('highPower.photos.tag')}
            title={t('highPower.photos.title')}
            sub={t('highPower.photos.sub')}
          />
          <PhotoGrid count={4} />
          <p className="note">{t('highPower.photos.note')}</p>
        </div>
      </section>
    </>
  )
}
