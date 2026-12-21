import { describe, expect, it } from 'vitest'
import en from './locales/en'
import es from './locales/es'
import { localizePath, stripLocale } from './locales'

/** Every dotted key path in a translation object, e.g. 'home.hero.tag'. */
function keyPaths(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix]
  return Object.entries(value).flatMap(([key, child]) => keyPaths(child, prefix ? `${prefix}.${key}` : key))
}

/** The {{placeholders}} used in a string, sorted. */
const placeholders = (text: string) => [...text.matchAll(/{{\s*(\w+)\s*}}/g)].map((m) => m[1]).sort()

function lookup(source: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], source)
}

describe('translations', () => {
  it('Spanish has exactly the same keys as English', () => {
    expect(keyPaths(es).sort()).toEqual(keyPaths(en).sort())
  })

  it('no Spanish string is empty', () => {
    const empty = keyPaths(es).filter((path) => String(lookup(es, path)).trim() === '')
    expect(empty).toEqual([])
  })

  it('Spanish uses the same {{placeholders}} as English', () => {
    for (const path of keyPaths(en)) {
      expect(placeholders(String(lookup(es, path))), path).toEqual(placeholders(String(lookup(en, path))))
    }
  })
})

describe('localizePath', () => {
  it('leaves English paths alone', () => {
    expect(localizePath('/shooting', 'en')).toBe('/shooting')
    expect(localizePath('/#about', 'en')).toBe('/#about')
  })

  it('prefixes Spanish paths', () => {
    expect(localizePath('/', 'es')).toBe('/es')
    expect(localizePath('/shooting', 'es')).toBe('/es/shooting')
    expect(localizePath('/#about', 'es')).toBe('/es/#about')
  })

  it('leaves same-page hash links alone', () => {
    expect(localizePath('#contact', 'es')).toBe('#contact')
  })
})

describe('stripLocale', () => {
  it('removes the language prefix', () => {
    expect(stripLocale('/es')).toBe('/')
    expect(stripLocale('/es/shooting/high-power')).toBe('/shooting/high-power')
  })

  it('leaves English paths and look-alikes alone', () => {
    expect(stripLocale('/shooting')).toBe('/shooting')
    expect(stripLocale('/essays')).toBe('/essays')
  })
})
