import type { ReactNode } from 'react'

type PhotoSlotProps = {
  /** Text shown inside the placeholder. */
  label?: ReactNode
  /** Label font size in px. The original uses 10, 11 or the 12px default depending on the grid. */
  labelSize?: number
}

/**
 * Striped placeholder where a photo will go. Its size and aspect ratio come
 * from the grid it sits in (see site.css), so it takes no dimensions itself.
 * Once real images exist, this is the component to extend with a `src` prop.
 */
export default function PhotoSlot({ label = 'Photo', labelSize }: PhotoSlotProps) {
  return (
    <div className="photo-slot">
      <div className="ph-label" style={labelSize ? { fontSize: labelSize } : undefined}>
        {label}
      </div>
    </div>
  )
}
