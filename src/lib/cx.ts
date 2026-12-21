/**
 * Joins class names, skipping anything falsy.
 *
 *   cx(styles.links, open && styles.open)  ->  "links_x1 open_x2" or "links_x1"
 */
export function cx(...names: Array<string | false | null | undefined>): string | undefined {
  const joined = names.filter(Boolean).join(' ')
  return joined || undefined
}
