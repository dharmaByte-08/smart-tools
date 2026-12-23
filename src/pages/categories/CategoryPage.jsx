import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useFilteredTools } from '@/hooks/useFilteredTools'
import { SEOHead } from '@/components/seo/SEOHead'
import { PageContainer } from '@/components/layout/PageContainer'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { ToolSearch } from '@/components/tools/ToolSearch'
import { ToolGrid } from '@/components/tools/ToolGrid'
import { FAQAccordion } from '@/components/tools/FAQAccordion'
import { ContentSections } from '@/components/content/ContentSections'
import { buildFaqPageSchema } from '@/utils/seo/jsonLd'

const PAGE_SLUG_TO_CATEGORY = {
  'image-tools': 'image',
  'pdf-tools': 'pdf',
  'qr-tools': 'qr',
  'document-tools': 'document',
}

export default function CategoryPage({ pageSlug }) {
  const { lang = 'en' } = useParams()
  const { t } = useTranslation(['pages', 'common', 'navigation', 'pageContent'])
  const [search, setSearch] = useState('')

  const categoryId = PAGE_SLUG_TO_CATEGORY[pageSlug] || null
  const categoryLabels = {
    image: 'categoryImage',
    pdf: 'categoryPdf',
    qr: 'categoryQr',
    document: 'categoryDocument',
  }
  const tools = useFilteredTools(search, categoryId)

  const path = `/${lang}/${pageSlug}`
  const baseFaq = [
    { question: t('pages:categoryPageFaqQ1'), answer: t('pages:categoryPageFaqA1') },
    { question: t('pages:categoryPageFaqQ2'), answer: t('pages:categoryPageFaqA2') },
  ]
  const extraFaq = t(`pageContent:${pageSlug}.faq`, { returnObjects: true })
  const faq = Array.isArray(extraFaq)
    ? [...baseFaq, ...extraFaq.filter((item) => item?.question && item?.answer)]
    : baseFaq
  const extraSections = t(`pageContent:${pageSlug}.sections`, { returnObjects: true })
  const sections = Array.isArray(extraSections) ? extraSections : []
  const jsonLd = faq.length > 0 ? buildFaqPageSchema(faq) : null

  return (
    <>
      <SEOHead
        title={t(`pages:${pageSlug}.title`)}
        description={t(`pages:${pageSlug}.description`)}
        path={path}
        jsonLd={jsonLd}
      />
      <PageContainer>
        <Breadcrumb
          items={[
            { label: t('common:breadcrumbHome'), to: '' },
            categoryId
              ? { label: t(`common:${categoryLabels[categoryId]}`), to: pageSlug }
              : { label: t('navigation:nav.allTools') },
          ]}
        />
        <header className="mb-8 max-w-3xl">
          <h1 className="text-3xl font-bold" tabIndex={-1}>
            {t(`pages:${pageSlug}.title`)}
          </h1>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">{t(`pages:${pageSlug}.intro`)}</p>
        </header>
        <ContentSections sections={sections} />
        <ToolSearch value={search} onChange={setSearch} className="mb-8 max-w-md" />
        <ToolGrid tools={tools} />
        <section className="mt-12 max-w-2xl">
          <h2 className="text-xl font-semibold">{t('common:faq')}</h2>
          <div className="mt-4">
            <FAQAccordion items={faq} />
          </div>
        </section>
      </PageContainer>
    </>
  )
}