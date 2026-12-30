import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Layout from '../../components/Layout'
import { SOCIAL } from '../../data/site'
import type { Locale } from '../../i18n/locales'
import QueryProvider from '../../lib/QueryProvider'
import SocialFeed from './SocialFeed'
import { SocialFeedClientContext } from './SocialFeedClientContext'
import type { FeedPost, SocialFeedClient, SocialPlatform } from './socialFeedClient'

const INSTAGRAM_POSTS: FeedPost[] = [
  { id: 'instagram:1', permalink: 'https://www.instagram.com/p/one/', imageUrl: '/api/feed/media/instagram-1.jpg', caption: 'Zeroing at 200 yards' },
  { id: 'instagram:2', permalink: 'https://www.instagram.com/p/two/', imageUrl: '/api/feed/media/instagram-2.jpg', caption: null },
]

const FACEBOOK_POSTS: FeedPost[] = [
  { id: 'facebook:9_1', permalink: 'https://www.facebook.com/9/posts/1', imageUrl: '/api/feed/media/facebook-9_1.jpg', caption: 'New article is live' },
]

const clientWith = (posts: Record<SocialPlatform, FeedPost[]>): SocialFeedClient => ({
  getPosts: (platform) => Promise.resolve(posts[platform]),
})

const failingClient: SocialFeedClient = {
  getPosts: () => Promise.reject(new Error('backend unreachable')),
}

function renderFeed(client: SocialFeedClient, locale: Locale = 'en') {
  return render(
    <QueryProvider>
      <SocialFeedClientContext value={client}>
        <MemoryRouter>
          <Routes>
            <Route element={<Layout locale={locale} />}>
              <Route index element={<SocialFeed />} />
            </Route>
          </Routes>
        </MemoryRouter>
      </SocialFeedClientContext>
    </QueryProvider>,
  )
}

/** The six tiles: every link in the section's grid, in order. */
const tiles = () => screen.getAllByRole('link').filter((link) => /@serena/i.test(link.textContent ?? ''))

describe('social feed', () => {
  it('shows Instagram posts first, each tile opening its post', async () => {
    renderFeed(clientWith({ instagram: INSTAGRAM_POSTS, facebook: FACEBOOK_POSTS }))

    const first = await screen.findByRole('link', { name: /Zeroing at 200 yards/ })
    expect(first).toHaveAttribute('href', 'https://www.instagram.com/p/one/')
    expect(within(first).getByRole('img')).toHaveAttribute('src', '/api/feed/media/instagram-1.jpg')
    expect(screen.getByRole('button', { name: 'Instagram' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Facebook' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('describes a post without a caption by its platform', async () => {
    renderFeed(clientWith({ instagram: INSTAGRAM_POSTS, facebook: [] }))

    expect(await screen.findByRole('img', { name: 'Instagram post' })).toBeInTheDocument()
  })

  it('describes it in Spanish on the Spanish site', async () => {
    renderFeed(clientWith({ instagram: INSTAGRAM_POSTS, facebook: [] }), 'es')

    expect(await screen.findByRole('img', { name: 'Publicación de Instagram' })).toBeInTheDocument()
  })

  it('switches to Facebook posts when Facebook is chosen', async () => {
    const user = userEvent.setup()
    renderFeed(clientWith({ instagram: INSTAGRAM_POSTS, facebook: FACEBOOK_POSTS }))
    await screen.findByRole('link', { name: /Zeroing at 200 yards/ })

    await user.click(screen.getByRole('button', { name: 'Facebook' }))

    const post = await screen.findByRole('link', { name: /New article is live/ })
    expect(post).toHaveAttribute('href', 'https://www.facebook.com/9/posts/1')
    expect(screen.queryByRole('link', { name: /Zeroing at 200 yards/ })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Facebook' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('always shows six tiles, filling the ones without a post with placeholders that open the profile', async () => {
    renderFeed(clientWith({ instagram: INSTAGRAM_POSTS, facebook: FACEBOOK_POSTS }))
    await screen.findByRole('link', { name: /Zeroing at 200 yards/ })

    const all = tiles()
    expect(all).toHaveLength(6)
    expect(all.slice(2).map((tile) => tile.getAttribute('href'))).toEqual(Array(4).fill(SOCIAL.instagram))
  })

  it('falls back to six placeholder tiles when the backend cannot be reached', async () => {
    const user = userEvent.setup()
    renderFeed(failingClient)

    expect(tiles().map((tile) => tile.getAttribute('href'))).toEqual(Array(6).fill(SOCIAL.instagram))
    expect(tiles().flatMap((tile) => within(tile).queryAllByRole('img'))).toHaveLength(0)

    await user.click(screen.getByRole('button', { name: 'Facebook' }))
    expect(tiles().map((tile) => tile.getAttribute('href'))).toEqual(Array(6).fill(SOCIAL.facebook))
  })
})
