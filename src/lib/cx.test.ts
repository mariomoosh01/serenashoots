import { describe, expect, it } from 'vitest'
import { cx } from './cx'

describe('cx', () => {
  it('joins the truthy names with a space', () => {
    expect(cx('a', false, 'b', undefined, null, '')).toBe('a b')
  })

  it('returns undefined when nothing is left, so no empty class attribute is rendered', () => {
    expect(cx(false, undefined)).toBeUndefined()
  })
})
