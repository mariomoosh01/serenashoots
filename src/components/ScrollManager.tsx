import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Restores the scroll behaviour the static site got for free from the browser:
 * a link to "/#about" scrolls to that section, and a plain route change starts
 * at the top of the new page.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
