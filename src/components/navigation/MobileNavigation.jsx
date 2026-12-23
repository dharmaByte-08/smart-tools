import { Link, NavLink, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
import { mainNavLinks } from '@/config/navigation'
import { toolsRegistry } from '@/config/tools'
import { localizedPath, toolPath } from '@/utils/paths'
import { LanguageSwitcher } from './LanguageSwitcher'

export function MobileNavigation({ open, onClose }) {
  const { t } = useTranslation(['navigation', 'tools'])
  const { lang = 'en' } = useParams()

  if (!open) return null

  const navClass = ({ isActive }) =>
    `block rounded-lg px-3 py-2 text-sm font-medium ${
      isActive ? 'bg-primary-50 text-primary-700 dark:bg-primary-950' : 'text-slate-700 dark:text-slate-200'
    }`

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button type="button" className="absolute inset-0 bg-slate-900/50" aria-label="Close menu" onClick={onClose} />
      <div className="absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col bg-white shadow-xl dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-700">
          <span className="font-semibold">{t('navigation:nav.allTools')}</span>
          <button type="button" onClick={onClose} className="focus-ring rounded p-1" aria-label="Close">
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4" aria-label="Mobile">
          <hr className="mb-3 border-slate-200 dark:border-slate-700" />
          {mainNavLinks.map((link) =>
            link.id === 'home' ? (
              <NavLink key={link.id} to={localizedPath(lang)} end className={navClass} onClick={onClose}>
                {t(`navigation:${link.i18nKey}`)}
              </NavLink>
            ) : (
              <NavLink
                key={link.id}
                to={localizedPath(lang, link.path)}
                className={navClass}
                onClick={onClose}
              >
                {t(`navigation:${link.i18nKey}`)}
              </NavLink>
            )
          )}
          <Link
            to={localizedPath(lang, 'tools')}
            className="mt-2 block rounded-lg px-3 py-2 text-sm font-semibold text-primary-600"
            onClick={onClose}
          >
            {t('navigation:nav.allTools')}
          </Link>
          <ul className="mt-2 max-h-48 space-y-1 overflow-y-auto border-t border-slate-100 pt-2 dark:border-slate-800">
            {toolsRegistry.map((tool) => (
              <li key={tool.id}>
                <Link
                  to={toolPath(lang, tool.slug)}
                  className="block px-3 py-1.5 text-sm text-slate-600 dark:text-slate-300"
                  onClick={onClose}
                >
                  {t(`tools:${tool.i18nKey}.title`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-slate-200 p-4 dark:border-slate-700">
          <LanguageSwitcher className="w-full" />
        </div>
      </div>
    </div>
  )
}