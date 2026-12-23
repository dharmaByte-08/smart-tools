import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/** Scroll to top and focus main h1 on pathname change (PUSH/REPLACE/POP). */
export function RouteFocusManager() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const prevPath = useRef(pathname)

  useEffect(() => {
    if (pathname === prevPath.current) return
    prevPath.current = pathname

    const isPop = navigationType === 'POP'
    if (!isPop) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    requestAnimationFrame(() => {
      const main = document.getElementById('main-content')
      const heading = main?.querySelector('h1')
      if (heading && heading instanceof HTMLElement) {
        if (!heading.hasAttribute('tabindex')) {
          heading.setAttribute('tabindex', '-1')
        }
        if (!isPop) {
          heading.focus({ preventScroll: true })
        }
      }
    })
  }, [pathname, navigationType])

  return null
}