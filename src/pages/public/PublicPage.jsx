import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { SEOHead } from '@/components/seo/SEOHead'
import { PageContainer } from '@/components/layout/PageContainer'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { ContentSections } from '@/components/content/ContentSections'
import { LegalSummary } from '@/components/content/LegalSummary'
import { FAQAccordion } from '@/components/tools/FAQAccordion'
import { ContactForm } from '@/components/forms/ContactForm'
import { IssueReportForm } from '@/components/forms/IssueReportForm'
import { FeatureRequestForm } from '@/components/forms/FeatureRequestForm'
import { FORM_PAGE_KEYS } from '@/config/publicPages'
import { BLOG_POST_SLUGS } from '@/config/blog'
import { localizedPath } from '@/utils/paths'
import { buildFaqPageSchema } from '@/utils/seo/jsonLd'

function normalizeSections(t, pageKey) {
  const sections = t(`pageContent:${pageKey}.sections`, { returnObjects: true })
  return Array.isArray(sections) ? sections : []
}

function normalizeSummary(t, pageKey) {
  const summary = t(`pageContent:${pageKey}.summary`, { returnObjects: true })
  if (!summary || typeof summary !== 'object' || Array.isArray(summary)) return null
  const bullets = Array.isArray(summary.bullets) ? summary.bullets : []
  if (!summary.title && bullets.length === 0) return null
  return summary
}

function normalizeFaq(t, pageKey) {
  const items = t(`pageContent:${pageKey}.faq`, { returnObjects: true })
  if (!Array.isArray(items)) return []
  return items.filter((item) => item && item.question && item.answer)
}

export default function PublicPage({ pageKey }) {
  const { lang = 'en' } = useParams()
  const { t } = useTranslation(['pages', 'common', 'navigation', 'pageContent', 'forms', 'blog'])

  const path = `/${lang}/${pageKey}`
  const sections = normalizeSections(t, pageKey)
  const summary = normalizeSummary(t, pageKey)
  const faqItems = pageKey === 'faq' ? normalizeFaq(t, 'faq') : normalizeFaq(t, pageKey)
  const formType = FORM_PAGE_KEYS[pageKey]
  const jsonLd = faqItems.length > 0 ? buildFaqPageSchema(faqItems) : null

  return (
    <>
      <SEOHead
        title={t(`pages:${pageKey}.title`)}
        description={t(`pages:${pageKey}.description`)}
        path={path}
        jsonLd={jsonLd}
      />
      <PageContainer className="max-w-3xl">
        <Breadcrumb items={[{ label: t('common:breadcrumbHome'), to: '' }, { label: t(`pages:${pageKey}.title`) }]} />
        <h1 className="text-3xl font-bold" tabIndex={-1}>
          {t(`pages:${pageKey}.title`)}
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t(`pages:${pageKey}.intro`)}</p>

        <LegalSummary summary={summary} />
        <ContentSections sections={sections} />

        {pageKey === 'blog' && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold">{t('blog:indexHeading')}</h2>
            <ul className="mt-4 space-y-4">
              {BLOG_POST_SLUGS.map((slug) => (
                <li key={slug} className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
                  <time className="text-xs text-slate-500" dateTime={t(`blog:posts.${slug}.dateIso`)}>
                    {t(`blog:posts.${slug}.date`)}
                  </time>
                  <h3 className="mt-1 font-semibold">
                    <Link to={localizedPath(lang, `blog/${slug}`)} className="hover:text-primary-600">
                      {t(`blog:posts.${slug}.title`)}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t(`blog:posts.${slug}.excerpt`)}</p>
                  <Link
                    to={localizedPath(lang, `blog/${slug}`)}
                    className="mt-3 inline-flex items-center gap-1 text-sm text-primary-600"
                  >
                    {t('common:learnMore')} <ArrowRight className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {formType === 'contact' && <ContactForm />}
        {formType === 'issue' && <IssueReportForm />}
        {formType === 'feature' && <FeatureRequestForm />}

        {faqItems.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-semibold">{t('common:faq')}</h2>
            <div className="mt-4">
              <FAQAccordion items={faqItems} />
            </div>
          </section>
        )}
      </PageContainer>
    </>
  )
}