import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Shield, Zap, Globe, Sparkles, ArrowRight } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { TOOL_CATEGORIES, toolsRegistry, getPopularTools } from '@/config/tools'
import { CATEGORY_ICONS } from '@/config/categoryIcons'
import { localizedPath, toolPath } from '@/utils/paths'
import { useFilteredTools } from '@/hooks/useFilteredTools'
import { SEOHead } from '@/components/seo/SEOHead'
import { PageContainer } from '@/components/layout/PageContainer'
import { ToolSearch } from '@/components/tools/ToolSearch'
import { ToolGrid } from '@/components/tools/ToolGrid'
import { ToolCard } from '@/components/tools/ToolCard'
import { FAQAccordion } from '@/components/tools/FAQAccordion'
import { buildOrganizationSchema, buildWebSiteSchema, buildFaqPageSchema } from '@/utils/seo/jsonLd'
import { Button } from '@/components/common/Button'
import { BLOG_POST_SLUGS } from '@/config/blog'

export default function HomePage() {
  const { lang = 'en' } = useParams()
  const { t } = useTranslation(['home', 'common', 'navigation', 'tools', 'blog'])
  const [search, setSearch] = useState('')
  const filtered = useFilteredTools(search)
  const popular = getPopularTools()

  const faq = [
    { question: t('home:faqSection.q1'), answer: t('home:faqSection.a1') },
    { question: t('home:faqSection.q2'), answer: t('home:faqSection.a2') },
    { question: t('home:faqSection.q3'), answer: t('home:faqSection.a3') },
    { question: t('home:faqSection.q4'), answer: t('home:faqSection.a4') },
  ]

  return (
    <>
      <SEOHead
        title={t('home:hero.title')}
        description={siteConfig.description}
        path={`/${lang}`}
        jsonLd={[buildWebSiteSchema(lang), buildOrganizationSchema(), buildFaqPageSchema(faq)]}
      />
      <section className="border-b border-slate-200 bg-gradient-to-b from-primary-50 to-white dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <PageContainer className="py-14 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">
              {t('common:siteName')}
            </p>
            <h1
              className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl"
              tabIndex={-1}
            >
              {t('home:hero.title')}
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('home:hero.subtitle')}</p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <ToolSearch value={search} onChange={setSearch} className="w-full max-w-md" />
              <Link to={localizedPath(lang, 'tools')}>
                <Button type="button">{t('home:hero.cta')}</Button>
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>

      <PageContainer>
        <section className="py-12">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold">{t('common:popularTools')}</h2>
            <Link to={localizedPath(lang, 'tools')} className="text-sm font-medium text-primary-600">
              {t('common:viewAll')}
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((tool) => (
              <ToolCard key={tool.id} tool={tool} categoryColor={TOOL_CATEGORIES[tool.category].color} />
            ))}
          </div>
        </section>

        <section className="py-12">
          <h2 className="text-2xl font-bold">{t('home:categories.title')}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.values(TOOL_CATEGORIES).map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id]
              return (
                <Link
                  key={cat.id}
                  to={localizedPath(lang, cat.slug)}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary-200 dark:border-slate-700 dark:bg-slate-900"
                >
                  <Icon className="mb-3 size-8 text-primary-600" />
                  <h3 className="font-semibold">{t(`navigation:nav.${cat.id}Tools`)}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {t(`home:categories.${cat.id}Desc`)}
                  </p>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="py-12">
          <h2 className="text-2xl font-bold">{t('common:allTools')}</h2>
          {filtered.length === 0 ? (
            <p className="mt-4 text-slate-600">{t('common:searchNoResults')}</p>
          ) : (
            <div className="mt-6">
              <ToolGrid tools={search ? filtered : toolsRegistry} />
            </div>
          )}
        </section>

        <section className="py-12">
          <h2 className="text-2xl font-bold">{t('home:why.title')}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Shield, title: t('home:why.privacyTitle'), desc: t('home:why.privacyDesc') },
              { icon: Sparkles, title: t('home:why.freeTitle'), desc: t('home:why.freeDesc') },
              { icon: Zap, title: t('home:why.fastTitle'), desc: t('home:why.fastDesc') },
              { icon: Globe, title: t('home:why.langTitle'), desc: t('home:why.langDesc') },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
                <item.icon className="size-6 text-primary-600" />
                <h3 className="mt-3 font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-slate-900 px-6 py-10 text-white dark:bg-slate-800">
          <h2 className="text-2xl font-bold">{t('home:howItWorks.title')}</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {[1, 2, 3].map((step) => (
              <li key={step}>
                <span className="text-sm font-semibold text-primary-300">0{step}</span>
                <h3 className="mt-1 font-semibold">{t(`home:howItWorks.step${step}Title`)}</h3>
                <p className="mt-1 text-sm text-slate-300">{t(`home:howItWorks.step${step}Desc`)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="py-12">
          <h2 className="text-2xl font-bold">{t('home:recent.title')}</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t('home:recent.note')}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {toolsRegistry.slice(0, 6).map((tool) => (
              <Link
                key={tool.id}
                to={toolPath(lang, tool.slug)}
                className="rounded-full border border-slate-200 px-3 py-1 text-sm hover:border-primary-300 dark:border-slate-700"
              >
                {t(`tools:${tool.i18nKey}.title`)}
              </Link>
            ))}
          </div>
        </section>

        <section className="py-12">
          <h2 className="text-2xl font-bold">{t('home:blog.title')}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {BLOG_POST_SLUGS.map((slug) => (
              <article key={slug} className="rounded-xl border border-slate-200 p-5 dark:border-slate-700">
                <h3 className="font-semibold">{t(`blog:posts.${slug}.title`)}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t(`blog:posts.${slug}.excerpt`)}</p>
                <Link
                  to={localizedPath(lang, `blog/${slug}`)}
                  className="mt-3 inline-flex items-center gap-1 text-sm text-primary-600"
                >
                  {t('common:learnMore')} <ArrowRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="pb-16">
          <h2 className="text-2xl font-bold">{t('home:faqSection.title')}</h2>
          <div className="mt-4 max-w-3xl">
            <FAQAccordion items={faq} />
          </div>
        </section>
      </PageContainer>
    </>
  )
}