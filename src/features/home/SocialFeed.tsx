import { useState } from 'react'
import PhotoSlot from '../../components/PhotoSlot'
import SectionHead from '../../components/SectionHead'
import { FACEBOOK_HANDLE, INSTAGRAM_HANDLE, SOCIAL } from '../../data/site'
import { useT } from '../../i18n/hooks'
import { cx } from '../../lib/cx'
import { FEED_TILE_COUNT } from './data'
import styles from './SocialFeed.module.css'
import type { SocialPlatform } from './socialFeedClient'
import { useSocialFeed } from './useSocialFeed'

/** Brand names and handles are the same in every language. */
const PLATFORMS = [
  { id: 'instagram', name: 'Instagram', handle: INSTAGRAM_HANDLE, profile: SOCIAL.instagram, altKey: 'home.social.instagramPostAlt' },
  { id: 'facebook', name: 'Facebook', handle: FACEBOOK_HANDLE, profile: SOCIAL.facebook, altKey: 'home.social.facebookPostAlt' },
] as const

const ALT_MAX_LENGTH = 140

/** A caption can run to thousands of characters; alt text should not. */
function shorten(caption: string): string {
  const text = caption.replace(/\s+/g, ' ').trim()
  return text.length <= ALT_MAX_LENGTH ? text : `${text.slice(0, ALT_MAX_LENGTH - 1).trimEnd()}…`
}

/**
 * Serena's latest posts from the platform the visitor picks, Instagram first. Each tile opens its post.
 * Tiles with no post to show (still loading, fewer posts than tiles, backend unreachable) stay
 * placeholders that open her profile, so the grid always has the same shape.
 */
export default function SocialFeed() {
  const t = useT()
  const [platformId, setPlatformId] = useState<SocialPlatform>('instagram')
  const posts = useSocialFeed(platformId)
  const platform = PLATFORMS.find((p) => p.id === platformId) ?? PLATFORMS[0]

  return (
    <section id="social">
      <div className="wrap">
        <div className={styles.feedHead}>
          <SectionHead tag={t('home.social.tag')} title={t('home.social.title')} sub={t('home.social.sub')} />
          <div className={styles.feedLinks}>
            {PLATFORMS.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className={cx('btn', 'btn-line', id === platformId && styles.active)}
                aria-pressed={id === platformId}
                onClick={() => setPlatformId(id)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.feedGrid}>
          {Array.from({ length: FEED_TILE_COUNT }, (_, i) => {
            const post = posts[i]
            return (
              <a key={post?.id ?? i} className={styles.feedTile} href={post?.permalink ?? platform.profile}>
                {post?.imageUrl ? (
                  <img
                    className={styles.image}
                    src={post.imageUrl}
                    alt={post.caption ? shorten(post.caption) : t(platform.altKey)}
                    loading="lazy"
                  />
                ) : (
                  <PhotoSlot className={styles.photo} labelSize={10} label="" />
                )}
                <div className={styles.feedMeta}>{platform.handle}</div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
