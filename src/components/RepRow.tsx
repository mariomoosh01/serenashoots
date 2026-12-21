import styles from './RepRow.module.css'

type RepRowProps = {
  /** Small label above the names. */
  label: string
  /** Brand or publication names, shown as they are in every language. */
  names: readonly string[]
}

/** Ruled-off row of brand or publication names (sponsors, "also published in"). */
export default function RepRow({ label, names }: RepRowProps) {
  return (
    <div className={styles.repRow}>
      <span className="tag">{label}</span>
      <div className={styles.repMarks}>
        {names.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
    </div>
  )
}
