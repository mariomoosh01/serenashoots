import { API } from '../../data/site'

export type SocialPlatform = 'instagram' | 'facebook'

/** One post from the backend, already checked: both URLs are safe to put in `href` and `src`. */
export type FeedPost = {
  id: string
  permalink: string
  imageUrl: string | null
  caption: string | null
}

/** Where the social feed comes from. Components get it from context so tests can supply their own. */
export type SocialFeedClient = {
  getPosts: (platform: SocialPlatform, signal?: AbortSignal) => Promise<FeedPost[]>
}

const PERMALINK_HOSTS: Record<SocialPlatform, string> = {
  instagram: 'instagram.com',
  facebook: 'facebook.com',
}

const MEDIA_FILE = /^[a-z]+-[0-9_]+\.(jpg|png|webp)$/

/** A permalink is only used when it is an https link to the platform itself. */
function isPermalink(value: unknown, platform: SocialPlatform): value is string {
  if (typeof value !== 'string' || !URL.canParse(value)) return false
  const { protocol, hostname } = new URL(value)
  const host = PERMALINK_HOSTS[platform]
  return protocol === 'https:' && (hostname === host || hostname.endsWith(`.${host}`))
}

/** An image is only used when it is one of the backend's own media files. */
function isMediaUrl(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith(API.feedMedia) && MEDIA_FILE.test(value.slice(API.feedMedia.length))
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/**
 * Reads the backend's response defensively: anything that is not a well-formed post is dropped,
 * and an image URL that is not ours is treated as no image.
 */
export function parseFeed(body: unknown, platform: SocialPlatform): FeedPost[] {
  if (!isRecord(body) || !Array.isArray(body.posts)) return []
  const posts: FeedPost[] = []
  for (const item of body.posts) {
    if (!isRecord(item) || typeof item.id !== 'string' || !isPermalink(item.permalink, platform)) continue
    posts.push({
      id: item.id,
      permalink: item.permalink,
      imageUrl: isMediaUrl(item.imageUrl) ? item.imageUrl : null,
      caption: typeof item.caption === 'string' && item.caption.trim() !== '' ? item.caption : null,
    })
  }
  return posts
}

/** The real client: the backend's feed endpoint, same origin. */
export function createFetchSocialFeedClient(limit: number): SocialFeedClient {
  return {
    async getPosts(platform, signal) {
      const query = new URLSearchParams({ platform, limit: String(limit) })
      const response = await fetch(`${API.feed}?${query}`, { signal, headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error(`Feed request failed with status ${response.status}`)
      return parseFeed(await response.json(), platform)
    },
  }
}
