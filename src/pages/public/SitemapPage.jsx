import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SEOHead } from '@/components/seo/SEOHead'
import { PageContainer } from '@/components/layout/PageContainer'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { getHumanSitemapStructure } from '@/config/sitemap'
import { localizedPath } from '@/utils/paths'

const GROUP_ORDER = ['home', 'toolsHub', 'allTools', 'guides', 'company', 'support', 'legal']

function linkLabel(t, item) {
  if (item.blogPostSlug) return t(`blog:posts.${item.blogPostSlug}.title`)
  if (item.toolI18nKey) return t(`tools:${item.toolI18nKey}.title`)
  if (item.i18nKey) return t(`navigation:${item.i18nKey}`)
  return ''
}

function SitemapLinkList({ lang, items, t }) {
  return (
    <ul className="mt-3 columns-1 gap-x-8 sm:columns-2">
      {items.map((item) => {
        const key = item.path || 'home'
        return (
          <li key={key} className="mb-2 break-inside-avoid">
            <Link
              to={localizedPath(lang, item.path)}
              className="text-sm text-primary-600 hover:underline dark:text-primary-400"
            >
              {linkLabel(t, item)}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export default function SitemapPage() {
  const { lang = 'en' } = useParams()
  const { t } = useTranslation(['pages', 'common', 'sitemap', 'navigation', 'blog', 'tools'])
  const structure = getHumanSitemapStructure()
  const path = `/${lang}/sitemap`

  return (
    <>
      <SEOHead title={t('pages:sitemap.title')} description={t('pages:sitemap.description')} path={path} />
      <PageContainer className="max-w-4xl">
        <Breadcrumb items={[{ label: t('common:breadcrumbHome'), to: '' }, { label: t('pages:sitemap.title') }]} />
        <h1 className="text-3xl font-bold" tabIndex={-1}>
          {t('pages:sitemap.title')}
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('pages:sitemap.intro')}</p>

        <div className="mt-10 space-y-10">
          {GROUP_ORDER.map((groupId) => {
            const items = structure[groupId]
            if (!items?.length) return null
            return (
              <section key={groupId} aria-labelledby={`sitemap-${groupId}`}>
                <h2 id={`sitemap-${groupId}`} className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {t(`sitemap:groups.${groupId}`)}
                </h2>
                <SitemapLinkList lang={lang} items={items} t={t} />
              </section>
            )
          })}
        </div>
      </PageContainer>
    </>
  )
}