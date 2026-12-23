import { useEffect } from 'react'
import { Outlet, Navigate, useParams } from 'react-router-dom'
import { isValidLanguage, DEFAULT_LANGUAGE } from '@/config/languages'
import { getStoredLanguage, setStoredLanguage } from '@/i18n'
import i18n from '@/i18n'
import { ensureLanguageLoaded } from '@/i18n/loadLanguage'

export function LanguageLayout() {
  const { lang } = useParams()

  useEffect(() => {
    if (!isValidLanguage(lang)) return
    let cancelled = false
    ;(async () => {
      const loaded = await ensureLanguageLoaded(lang)
      if (cancelled || !loaded) return
      await i18n.changeLanguage(lang)
      document.documentElement.lang = lang
      setStoredLanguage(lang)
    })()
    return () => {
      cancelled = true
    }
  }, [lang])

  if (!isValidLanguage(lang)) {
    const fallback = getStoredLanguage() || DEFAULT_LANGUAGE
    return <Navigate to={`/${fallback}`} replace />
  }

  return <Outlet />
}