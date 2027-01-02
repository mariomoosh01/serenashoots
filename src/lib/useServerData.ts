import { useQuery } from '@tanstack/react-query'

type ServerDataOptions<T> = {
  /** Identifies the data in the cache; a different key is a different request. */
  key: readonly unknown[]
  load: (signal: AbortSignal) => Promise<T>
  /** Reload this often, in milliseconds, while the page is open. */
  refreshEvery?: number
}

/**
 * Loads data from the backend with caching, one retry and an optional refresh interval.
 * Returns `undefined` while loading and after a failure, so the caller renders its fallback.
 */
export function useServerData<T>({ key, load, refreshEvery }: ServerDataOptions<T>): T | undefined {
  const { data } = useQuery({
    queryKey: key,
    queryFn: ({ signal }) => load(signal),
    staleTime: refreshEvery,
    refetchInterval: refreshEvery,
    retry: 1,
  })
  return data
}
