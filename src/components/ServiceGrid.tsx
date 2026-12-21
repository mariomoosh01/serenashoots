import styles from './ServiceGrid.module.css'

type ServiceGridProps = {
  items: Array<{ id: string; title: string; text: string }>
}

/** Four columns of title + sentence. Used for Services (home) and Highlights (Shooting). */
export default function ServiceGrid({ items }: ServiceGridProps) {
  return (
    <div className={styles.servicesGrid}>
      {items.map((item) => (
        <div key={item.id} className={styles.service}>
          <div className={styles.stitle}>{item.title}</div>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  )
}
