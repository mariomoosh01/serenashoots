import PhotoSlot from './PhotoSlot'
import styles from './PhotoGrid.module.css'

type PhotoGridProps = {
  /** Number of placeholder photos. */
  count: number
}

/** Row of portrait photo placeholders. Used on the home page and High Power. */
export default function PhotoGrid({ count }: PhotoGridProps) {
  return (
    <div className={styles.photoGrid}>
      {Array.from({ length: count }, (_, i) => (
        <PhotoSlot key={i} className={styles.photo} labelSize={11} />
      ))}
    </div>
  )
}
