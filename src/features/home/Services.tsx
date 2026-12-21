import type { CSSProperties } from 'react'
import SectionHead from '../../components/SectionHead'
import ServiceGrid from '../../components/ServiceGrid'
import { useT } from '../../i18n/hooks'
import LocaleLink from '../../i18n/LocaleLink'
import { SERVICES } from './data'

// The original lays this row out, and shrinks its button, with inline styles.
const HEAD_ROW: CSSProperties = {
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: 24,
  flexWrap: 'wrap',
  marginBottom: 44,
}
const SMALL_BUTTON: CSSProperties = { padding: '9px 20px', fontSize: 13, whiteSpace: 'nowrap' }

export default function Services() {
  const t = useT()
  const items = SERVICES.map((id) => ({
    id,
    title: t(`home.services.items.${id}.title`),
    text: t(`home.services.items.${id}.text`),
  }))

  return (
    <section id="services" className="on-dark">
      <div className="wrap">
        <div style={HEAD_ROW}>
          <SectionHead
            tag={t('home.services.tag')}
            title={t('home.services.title')}
            sub={t('home.services.sub')}
            style={{ marginBottom: 0 }}
          />
          <LocaleLink className="btn btn-solid" to="#contact" style={SMALL_BUTTON}>
            {t('home.services.contact')}
          </LocaleLink>
        </div>
        <ServiceGrid items={items} />
      </div>
    </section>
  )
}
