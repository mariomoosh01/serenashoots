import styles from './StatRow.module.css'

type StatRowProps = {
  items: Array<{ id: string; num: string; text: string }>
}

/** Row of large figures with a caption each. */
export default function StatRow({ items }: StatRowProps) {
  return (
    <div className={styles.statRow}>
      {items.map((item) => (
        <div key={item.id} className={styles.stat}>
          <div className={styles.num}>{item.num}</div>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  )
}
