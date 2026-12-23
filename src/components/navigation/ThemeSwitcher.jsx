import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/app/providers/ThemeProvider'
import { useTranslation } from 'react-i18next'

export function ThemeSwitcher({ className = '' }) {
  const { resolvedTheme, toggleTheme } = useTheme()
  const { t } = useTranslation('common')
  const isDark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`focus-ring inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 ${className}`}
      aria-label={t('theme')}
      title={isDark ? t('themeLight') : t('themeDark')}
    >
      {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  )
}