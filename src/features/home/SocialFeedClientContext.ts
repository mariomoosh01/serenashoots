import { createContext, useContext } from 'react'
import { FEED_TILE_COUNT } from './data'
import { createFetchSocialFeedClient } from './socialFeedClient'
import type { SocialFeedClient } from './socialFeedClient'

/** Defaults to the real backend; wrap a tree in `SocialFeedClientContext` to supply another client. */
export const SocialFeedClientContext = createContext<SocialFeedClient>(createFetchSocialFeedClient(FEED_TILE_COUNT))

export function useSocialFeedClient(): SocialFeedClient {
  return useContext(SocialFeedClientContext)
}
