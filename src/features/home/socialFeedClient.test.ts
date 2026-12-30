import { describe, expect, it } from 'vitest'
import { parseFeed } from './socialFeedClient'

const post = (overrides: Record<string, unknown> = {}) => ({
  id: 'instagram:1',
  platform: 'instagram',
  permalink: 'https://www.instagram.com/p/abc/',
  imageUrl: '/api/feed/media/instagram-1.jpg',
  caption: 'At the range',
  publishedAt: '2026-12-02T10:00:00+00:00',
  ...overrides,
})

describe('parseFeed', () => {
  it('keeps a well-formed post', () => {
    expect(parseFeed({ posts: [post()] }, 'instagram')).toEqual([
      {
        id: 'instagram:1',
        permalink: 'https://www.instagram.com/p/abc/',
        imageUrl: '/api/feed/media/instagram-1.jpg',
        caption: 'At the range',
      },
    ])
  })

  it.each([
    ['a script URL', 'javascript:alert(1)'],
    ['plain http', 'http://www.instagram.com/p/abc/'],
    ['another site', 'https://example.com/p/abc/'],
    ['a look-alike host', 'https://notinstagram.com/p/abc/'],
    ['the other platform', 'https://www.facebook.com/1/posts/2'],
    ['a missing link', undefined],
  ])('drops a post whose permalink is %s', (_, permalink) => {
    expect(parseFeed({ posts: [post({ permalink })] }, 'instagram')).toEqual([])
  })

  it.each([
    ['on another origin', 'https://example.com/a.jpg'],
    ['outside the media folder', '/api/feed/media/../../secret.jpg'],
    ['a script URL', 'javascript:alert(1)'],
    ['missing', null],
  ])('shows no image when the image URL is %s', (_, imageUrl) => {
    expect(parseFeed({ posts: [post({ imageUrl })] }, 'instagram')[0]?.imageUrl).toBeNull()
  })

  it('treats a blank caption as no caption', () => {
    expect(parseFeed({ posts: [post({ caption: '  ' })] }, 'instagram')[0]?.caption).toBeNull()
  })

  it.each([[null], ['nope'], [{}], [{ posts: 'nope' }], [{ posts: [null, 3, {}] }]])('returns nothing for %j', (body) => {
    expect(parseFeed(body, 'instagram')).toEqual([])
  })
})
