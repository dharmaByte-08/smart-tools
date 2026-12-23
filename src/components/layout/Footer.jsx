import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '@/config/site'
import { footerLinkGroups } from '@/config/navigation'
import { localizedPath } from '@/utils/paths'

export function Footer() {
  const { t } = useTranslation('navigation')
  const { lang = 'en' } = useParams()

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {footerLinkGroups.map((group) => (
          <div key={group.titleKey}>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{t(group.titleKey)}</h3>
            <ul className="mt-3 space-y-2">
              {group.links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={localizedPath(lang, link.path)}
                    className="text-sm text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400"
                  >
                    {t(link.i18nKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <p className="font-medium text-slate-800 dark:text-slate-200">{siteConfig.name}</p>
        <p className="mt-1">{t('footer.tagline')}</p>
        <p className="mt-2">
          © {new Date().getFullYear()} {siteConfig.name}. {t('footer.rights')}
        </p>
      </div>
    </footer>
  )
}