import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/globals.css'
import { isValidLanguage, DEFAULT_LANGUAGE } from '@/config/languages'
import { getStoredLanguage } from '@/i18n'
import { ensureI18nReady } from '@/i18n/loadLanguage'
import App from '@/app/App.jsx'

function detectInitialLanguage() {
  const segment = window.location.pathname.split('/').filter(Boolean)[0]
  if (isValidLanguage(segment)) return segment
  return getStoredLanguage() || DEFAULT_LANGUAGE
}

async function bootstrap() {
  const initialLang = detectInitialLanguage()
  document.documentElement.lang = initialLang
  await ensureI18nReady(initialLang, DEFAULT_LANGUAGE)

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
}

bootstrap()