import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import type { ReactNode } from 'react'

type QueryProviderProps = {
  children: ReactNode
}

/**
 * Makes server data available to the hooks below it. This file and `useServerData.ts`
 * are the only ones that import TanStack Query, so the library can be swapped here.
 */
export default function QueryProvider({ children }: QueryProviderProps) {
  // One client per mounted app, so tests never share a cache.
  const [client] = useState(() => new QueryClient())
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
