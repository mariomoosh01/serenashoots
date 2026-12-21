import type { CSSProperties } from 'react'
import { cx } from '../lib/cx'

type SectionHeadProps = {
  /** Small red label above the heading. */
  tag: string
  title: string
  /** Optional sentence under the heading. */
  sub?: string
  /** Centre the block (Photography section). */
  center?: boolean
  /** The original sets a different bottom margin inline in a few places. */
  style?: CSSProperties
}

/** Label + heading + optional intro that opens most sections. */
export default function SectionHead({ tag, title, sub, center, style }: SectionHeadProps) {
  return (
    <div className={cx('section-head', center && 'center')} style={style}>
      <span className="tag">{tag}</span>
      <h2 className="display">{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  )
}
