import { useState } from 'react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Menu, X, Wrench } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { mainNavLinks } from '@/config/navigation'
import { TOOL_CATEGORIES, toolsRegistry } from '@/config/tools'
import { localizedPath, toolPath } from '@/utils/paths'
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher'
import { ThemeSwitcher } from '@/components/navigation/ThemeSwitcher'
import { MobileNavigation } from '@/components/navigation/MobileNavigation'

export function Header() {
  const { t } = useTranslation('navigation')
  const { lang = 'en' } = useParams()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)

  const navClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300'
        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to={localizedPath(lang)} className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary-600 text-white">
            <Wrench className="size-5" aria-hidden />
          </span>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {mainNavLinks.map((link) => {
            if (link.id === 'home') {
              return (
                <NavLink key={link.id} to={localizedPath(lang)} end className={navClass}>
                  {t(link.i18nKey)}
                </NavLink>
              )
            }
            return (
              <NavLink key={link.id} to={localizedPath(lang, link.path)} className={navClass}>
                {t(link.i18nKey)}
              </NavLink>
            )
          })}

          <div className="relative" onMouseEnter={() => setToolsOpen(true)} onMouseLeave={() => setToolsOpen(false)}>
            <Link
              to={localizedPath(lang, 'tools')}
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {t('nav.allTools')}
              <ChevronDown className="size-4" />
            </Link>
            {toolsOpen && (
              <div className="absolute left-0 top-full z-50 w-[32rem] rounded-xl border border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                <div className="grid grid-cols-2 gap-4">
                  {Object.values(TOOL_CATEGORIES).map((cat) => (
                    <div key={cat.id}>
                      <Link
                        to={localizedPath(lang, cat.slug)}
                        className="text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400"
                      >
                        {t(`nav.${cat.id === 'document' ? 'documentTools' : `${cat.id}Tools`}`)}
                      </Link>
                      <ul className="mt-2 space-y-1">
                        {toolsRegistry
                          .filter((tool) => tool.category === cat.id)
                          .slice(0, 4)
                          .map((tool) => (
                            <li key={tool.id}>
                              <Link
                                to={toolPath(lang, tool.slug)}
                                className="text-sm text-slate-600 hover:text-primary-600 dark:text-slate-300"
                              >
                                {t(`tools:${tool.i18nKey}.title`)}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:block" />
          <ThemeSwitcher />
          <button
            type="button"
            className="focus-ring rounded-lg border border-slate-200 p-2 lg:hidden dark:border-slate-700"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}