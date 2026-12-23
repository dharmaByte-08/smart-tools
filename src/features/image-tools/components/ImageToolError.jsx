import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Alert } from '@/components/common/Alert'

function isTypingTarget(el) {
  if (!el || !(el instanceof HTMLElement)) return false
  const tag = el.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable
}

export function ImageToolError({ errorKey }) {
  const { t } = useTranslation('errors')
  const alertRef = useRef(null)
  const prevKey = useRef(null)

  useEffect(() => {
    if (!errorKey) {
      prevKey.current = null
      return
    }
    if (errorKey === prevKey.current) return
    prevKey.current = errorKey
    const node = alertRef.current
    if (!node) return
    const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    node.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' })
    if (!isTypingTarget(document.activeElement)) {
      node.focus({ preventScroll: true })
    }
  }, [errorKey])

  if (!errorKey) return null

  return (
    <Alert
      variant="error"
      className="mb-4"
      role="alert"
      aria-live="assertive"
      tabIndex={-1}
      ref={alertRef}
    >
      {t(errorKey)}
    </Alert>
  )
}