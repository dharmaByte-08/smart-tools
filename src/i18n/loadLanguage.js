import i18n from '@/i18n'

const LANGUAGE_LOADERS = {
  en: () => import('./bundles/en.js'),
  gu: () => import('./bundles/gu.js'),
  hi: () => import('./bundles/hi.js'),
}

const loadedLanguages = new Set()
const pendingLoads = new Map()

import { I18N_NAMESPACES } from './namespaces.js'

function applyLanguageBundle(lng, bundle) {
  for (const ns of I18N_NAMESPACES) {
    if (bundle[ns]) {
      i18n.addResourceBundle(lng, ns, bundle[ns], true, true)
    }
  }
  loadedLanguages.add(lng)
}

export async function ensureLanguageLoaded(lng) {
  if (loadedLanguages.has(lng)) return true
  if (pendingLoads.has(lng)) return pendingLoads.get(lng)

  const loader = LANGUAGE_LOADERS[lng]
  if (!loader) return false

  const promise = loader()
    .then((mod) => {
      applyLanguageBundle(lng, mod.default)
      return true
    })
    .catch((err) => {
      console.error(`[i18n] Failed to load language "${lng}"`, err)
      return false
    })
    .finally(() => {
      pendingLoads.delete(lng)
    })

  pendingLoads.set(lng, promise)
  return promise
}

export async function ensureI18nReady(initialLang, fallbackLang = 'en') {
  if (fallbackLang !== initialLang) {
    await ensureLanguageLoaded(fallbackLang)
  }
  const ok = await ensureLanguageLoaded(initialLang)
  if (!ok && initialLang !== fallbackLang) {
    await ensureLanguageLoaded(fallbackLang)
    await i18n.changeLanguage(fallbackLang)
    return fallbackLang
  }
  await i18n.changeLanguage(initialLang)
  return initialLang
}