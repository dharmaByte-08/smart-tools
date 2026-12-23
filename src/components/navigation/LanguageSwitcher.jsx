import { useNavigate, useLocation } from 'react-router-dom'
import { LANGUAGES } from '@/config/languages'
import { switchLanguagePath } from '@/utils/paths'
import { setStoredLanguage } from '@/i18n'
import i18n from '@/i18n'

export function LanguageSwitcher({ className = '' }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const current = pathname.split('/')[1] || 'en'

  const onChange = (e) => {
    const lang = e.target.value
    setStoredLanguage(lang)
    i18n.changeLanguage(lang)
    document.documentElement.lang = lang
    navigate(switchLanguagePath(pathname, lang))
  }

  return (
    <select
      value={current}
      onChange={onChange}
      aria-label={i18n.t('language', { ns: 'common' })}
      className={`focus-ring rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-900 ${className}`}
    >
      {LANGUAGES.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.nativeLabel}
        </option>
      ))}
    </select>
  )
}