import { useServerData } from '../../lib/useServerData'
import { useSocialFeedClient } from './SocialFeedClientContext'
import type { FeedPost, SocialPlatform } from './socialFeedClient'

const REFRESH_EVERY_MS = 60_000

const NO_POSTS: FeedPost[] = []

/** The latest posts of one platform. Empty while loading, when there are none and when the backend is unreachable. */
export function useSocialFeed(platform: SocialPlatform): FeedPost[] {
  const client = useSocialFeedClient()
  const posts = useServerData({
    key: ['social-feed', platform],
    load: (signal) => client.getPosts(platform, signal),
    refreshEvery: REFRESH_EVERY_MS,
  })
  return posts ?? NO_POSTS
}
