import { Mail, MapPin, Phone, User } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '@/config/site'

export function ContactForm() {
  const { t } = useTranslation(['forms'])

  const details = [
    { label: t('forms:fields.name'), value: siteConfig.contactName, icon: User },
    { label: t('forms:fields.email'), value: siteConfig.email, icon: Mail, href: `mailto:${siteConfig.email}` },
    { label: t('forms:fields.mobile'), value: siteConfig.mobile, icon: Phone, href: `tel:${siteConfig.mobile}` },
    { label: t('forms:fields.address'), value: siteConfig.address, icon: MapPin },
  ]

  return (
    <section className="mt-8" aria-label={t('forms:contact.detailsHeading')}>
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        {t('forms:contact.detailsHeading')}
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {details.map(({ label, value, icon: Icon, href }) => (
          <div
            key={label}
            className="flex items-start gap-3 rounded-xl border border-slate-200 p-5 dark:border-slate-700"
          >
            <Icon className="mt-0.5 size-5 shrink-0 text-primary-600" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
              {href ? (
                <a className="mt-1 block font-semibold text-slate-900 underline hover:text-primary-600 dark:text-white" href={href}>
                  {value}
                </a>
              ) : (
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">{value}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}