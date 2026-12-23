import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SEOHead } from '@/components/seo/SEOHead'
import { PageContainer } from '@/components/layout/PageContainer'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { ContentSections } from '@/components/content/ContentSections'
import { isValidBlogSlug } from '@/config/blog'
import { getToolBySlug } from '@/config/tools'
import { localizedPath, getCanonicalUrl } from '@/utils/paths'
import { buildArticleSchema } from '@/utils/seo/jsonLd'

function BlogRelatedTools({ lang, postSlug, t }) {
  const slugs = [
    t(`blog:posts.${postSlug}.relatedToolSlug`, { defaultValue: '' }),
    t(`blog:posts.${postSlug}.relatedToolSlug2`, { defaultValue: '' }),
  ].filter(Boolean)
  const uniqueSlugs = [...new Set(slugs)]
  if (uniqueSlugs.length === 0) return null

  return (
    <nav className="mt-8" aria-labelledby="blog-related-tools">
      <h2 id="blog-related-tools" className="text-sm font-semibold text-slate-900 dark:text-slate-100">
        {t('blog:relatedToolsHeading')}
      </h2>
      <ul className="mt-2 space-y-1">
        {uniqueSlugs.map((slug) => {
          const tool = getToolBySlug(slug)
          if (!tool) return null
          return (
            <li key={slug}>
              <Link to={localizedPath(lang, slug)} className="text-sm font-medium text-primary-600 hover:underline">
                {t(`tools:${tool.i18nKey}.title`)} →
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default function BlogPostPage() {
  const { lang = 'en', postSlug } = useParams()
  const { t } = useTranslation(['blog', 'pages', 'common', 'navigation', 'tools'])

  if (!isValidBlogSlug(postSlug)) {
    return <Navigate to={localizedPath(lang, '404')} replace />
  }

  const path = `/${lang}/blog/${postSlug}`
  const title = t(`blog:posts.${postSlug}.title`)
  const description = t(`blog:posts.${postSlug}.excerpt`)
  const sections = t(`blog:posts.${postSlug}.sections`, { returnObjects: true })
  const sectionList = Array.isArray(sections) ? sections : []

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        path={path}
        ogType="article"
        jsonLd={buildArticleSchema({
          title,
          description,
          url: getCanonicalUrl(path),
          datePublished: t(`blog:posts.${postSlug}.dateIso`),
          lang,
        })}
      />
      <PageContainer className="max-w-3xl">
        <Breadcrumb
          items={[
            { label: t('common:breadcrumbHome'), to: '' },
            { label: t('pages:blog.title'), to: 'blog' },
            { label: title },
          ]}
        />
        <article>
          <time className="text-sm text-slate-500" dateTime={t(`blog:posts.${postSlug}.dateIso`)}>
            {t(`blog:posts.${postSlug}.date`)}
          </time>
          <h1 className="mt-2 text-3xl font-bold">{title}</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{description}</p>
          <ContentSections sections={sectionList} />
          <BlogRelatedTools lang={lang} postSlug={postSlug} t={t} />
        </article>
      </PageContainer>
    </>
  )
}