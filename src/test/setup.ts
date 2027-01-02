import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom does not implement scrolling; ScrollManager calls both of these.
vi.stubGlobal('scrollTo', vi.fn())
Element.prototype.scrollIntoView = vi.fn()

// Tests never reach the network. A component that loads data gets its client through context
// (see SocialFeed.test.tsx); anything that still calls fetch sees a failed request.
vi.stubGlobal(
  'fetch',
  vi.fn(() => Promise.reject(new Error('Network access is not available in tests'))),
)

afterEach(() => {
  cleanup()
})
