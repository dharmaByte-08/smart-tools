import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { TOOL_CATEGORIES, getRelatedTools } from '@/config/tools'
import { getGuidesForToolSlug } from '@/config/toolGuides'
import { localizedPath } from '@/utils/paths'
import { PageContainer } from '@/components/layout/PageContainer'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { SEOHead } from '@/components/seo/SEOHead'
import { Alert } from '@/components/common/Alert'
import { ToolCard } from '@/components/tools/ToolCard'
import { FAQAccordion } from '@/components/tools/FAQAccordion'
import { ToolMetaPanels } from '@/components/tools/ToolMetaPanels'
import { getCanonicalUrl } from '@/utils/paths'
import { buildBreadcrumbSchema, buildFaqPageSchema, buildWebApplicationSchema } from '@/utils/seo/jsonLd'
import { getToolMeta } from '@/utils/toolMeta'

export function ToolLayout({ tool, children }) {
  const { lang = 'en' } = useParams()
  const { t } = useTranslation(['tools', 'toolMeta', 'common', 'blog'])
  const category = TOOL_CATEGORIES[tool.category]
  const related = getRelatedTools(tool)
  const categoryLabels = {
    image: 'categoryImage',
    pdf: 'categoryPdf',
    qr: 'categoryQr',
    document: 'categoryDocument',
  }

  const path = `/${lang}/${tool.slug}`
  const { faq: faqItems, limitations, formatList, tipList } = getToolMeta(t, tool.i18nKey)

  const toolTitle = t(`${tool.i18nKey}.title`)
  const toolDescription = t(`${tool.i18nKey}.description`)
  const howToStepsKey = {
    image: 'howToStepsImage',
    pdf: 'howToStepsPdf',
    qr: 'howToStepsQr',
    document: 'howToStepsDocument',
  }[tool.category]
  const howToSteps = t(`tools:toolPage.${howToStepsKey}`, { returnObjects: true })
  const stepList = Array.isArray(howToSteps) ? howToSteps : []
  const guideSlugs = getGuidesForToolSlug(tool.slug)

  const jsonLd = [
    buildWebApplicationSchema({
      name: toolTitle,
      description: toolDescription,
      url: getCanonicalUrl(path),
    }),
    buildBreadcrumbSchema([
      { name: t('common:breadcrumbHome'), url: getCanonicalUrl(`/${lang}`) },
      { name: t(`common:${categoryLabels[tool.category]}`), url: getCanonicalUrl(`/${lang}/${category.slug}`) },
      { name: toolTitle, url: getCanonicalUrl(path) },
    ]),
    ...(faqItems.length > 0 ? [buildFaqPageSchema(faqItems)] : []),
  ]

  return (
  <>
    <SEOHead title={t(`${tool.i18nKey}.title`)} description={t(`${tool.i18nKey}.description`)} path={path} jsonLd={jsonLd} />
    <PageContainer>
      <Breadcrumb
        items={[
          { label: t('common:breadcrumbHome'), to: '' },
          { label: t(`common:${categoryLabels[tool.category]}`), to: category.slug },
          { label: t(`${tool.i18nKey}.title`) },
        ]}
      />

      <header className="mb-8 max-w-3xl">
        <h1
          className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          tabIndex={-1}
        >
          {t(`${tool.i18nKey}.title`)}
        </h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">{t(`${tool.i18nKey}.description`)}</p>
      </header>

      <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        {children}
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="text-lg font-semibold">{t('common:howToUse')}</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {stepList.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <Alert variant="info" className="mt-4">
            {tool.category === 'document' ? t('common:privacyLocalText') : t('common:privacyLocal')}
          </Alert>
          <ToolMetaPanels formatList={formatList} tipList={tipList} />
          <p className="text-muted mt-4 text-sm">{limitations}</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">{t('common:faq')}</h2>
          <div className="mt-3">
            <FAQAccordion items={faqItems} />
          </div>
        </section>
      </div>

      {guideSlugs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold">{t('common:relatedGuides')}</h2>
          <ul className="mt-3 space-y-2">
            {guideSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  to={localizedPath(lang, `blog/${slug}`)}
                  className="text-sm font-medium text-primary-600 hover:underline"
                >
                  {t(`blog:posts.${slug}.title`)} →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-lg font-semibold">{t('common:relatedTools')}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {related.map((rel) => (
            <ToolCard key={rel.id} tool={rel} categoryColor={category.color} />
          ))}
        </div>
      </section>
    </PageContainer>
  </>
  )
}