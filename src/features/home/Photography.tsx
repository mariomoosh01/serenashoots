import PhotoGrid from '../../components/PhotoGrid'
import SectionHead from '../../components/SectionHead'
import { useT } from '../../i18n/hooks'

export default function Photography() {
  const t = useT()
  return (
    <section id="photography" className="band-blue">
      <div className="wrap">
        <SectionHead
          center
          tag={t('home.photography.tag')}
          title={t('home.photography.title')}
          sub={t('home.photography.sub')}
        />
        <PhotoGrid count={4} />
      </div>
    </section>
  )
}
