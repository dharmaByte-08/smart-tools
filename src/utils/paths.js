import { DEFAULT_LANGUAGE } from '@/config/languages'

export function localizedPath(lang, segment = '') {
  const clean = segment.replace(/^\//, '')
  return clean ? `/${lang}/${clean}` : `/${lang}`
}

export function toolPath(lang, slug) {
  return localizedPath(lang, slug)
}

export function getCanonicalUrl(pathSegment = '') {
  const base = (import.meta.env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/$/, '')
  const path = pathSegment.startsWith('/') ? pathSegment : `/${pathSegment}`
  return `${base}${path}`
}

export function switchLanguagePath(currentPathname, newLang) {
  const parts = currentPathname.split('/').filter(Boolean)
  if (parts.length === 0) return `/${newLang}`
  parts[0] = newLang
  return `/${parts.join('/')}`
}

export function defaultLangRedirect(storedLang) {
  return `/${storedLang || DEFAULT_LANGUAGE}`
}