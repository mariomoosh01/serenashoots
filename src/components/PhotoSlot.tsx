import type { ReactNode } from 'react'
import { cx } from '../lib/cx'
import styles from './PhotoSlot.module.css'

type PhotoSlotProps = {
  /** Text shown inside the placeholder. */
  label?: ReactNode
  /** Label font size in px. The original uses 10, 11 or the 12px default depending on the grid. */
  labelSize?: number
  /** Class from the parent's CSS Module that sizes or positions the slot (aspect ratio, border). */
  className?: string
}

/**
 * Striped placeholder where a photo will go. It has no size of its own: the
 * parent sizes it through `className`. Once real images exist, this is the
 * component to extend with a `src` prop.
 */
export default function PhotoSlot({ label = 'Photo', labelSize, className }: PhotoSlotProps) {
  return (
    <div className={cx(styles.photoSlot, className)}>
      <div className={styles.label} style={labelSize ? { fontSize: labelSize } : undefined}>
        {label}
      </div>
    </div>
  )
}
