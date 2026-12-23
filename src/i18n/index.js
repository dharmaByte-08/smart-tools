import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { DEFAULT_LANGUAGE, LANGUAGE_CODES } from '@/config/languages'
import { I18N_NAMESPACES } from './namespaces.js'

const STORAGE_KEY = 'smarttoolshub_lang'

export function getStoredLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && LANGUAGE_CODES.includes(stored)) return stored
  } catch {
    /* ignore */
  }
  return DEFAULT_LANGUAGE
}

export function setStoredLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* ignore */
  }
}

i18n.use(initReactI18next).init({
  resources: {},
  lng: DEFAULT_LANGUAGE,
  fallbackLng: DEFAULT_LANGUAGE,
  defaultNS: 'common',
  ns: I18N_NAMESPACES,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
})

export default i18n