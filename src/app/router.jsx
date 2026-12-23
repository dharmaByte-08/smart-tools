import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { LanguageLayout } from './LanguageLayout'
import { ToolPageSkeleton } from '@/components/tools/ToolPageSkeleton'
import { getStoredLanguage } from '@/i18n'
import { DEFAULT_LANGUAGE } from '@/config/languages'
import { toolsRegistry } from '@/config/tools'
import { TOOL_PAGE_LOADERS } from '@/config/toolRoutes'
import { staticPages } from '@/config/navigation'

const HomePage = lazy(() => import('@/pages/home/HomePage'))
const CategoryPage = lazy(() => import('@/pages/categories/CategoryPage'))
const PublicPage = lazy(() => import('@/pages/public/PublicPage'))
const BlogPostPage = lazy(() => import('@/pages/public/BlogPostPage'))
const SitemapPage = lazy(() => import('@/pages/public/SitemapPage'))
const NotFoundPage = lazy(() => import('@/pages/not-found/NotFoundPage'))
const GenericToolPage = lazy(() => import('@/pages/tools/GenericToolPage'))

const categorySlugs = ['tools', 'image-tools', 'pdf-tools', 'qr-tools', 'document-tools']
const staticWithoutCategories = staticPages.filter((p) => !categorySlugs.includes(p) && p !== 'sitemap')

function lazyRoute(Component, props) {
  return (
    <Suspense fallback={<ToolPageSkeleton />}>
      <Component {...props} />
    </Suspense>
  )
}

const toolRoutes = toolsRegistry.map((tool) => {
  const loader = TOOL_PAGE_LOADERS[tool.slug]
  if (loader) {
    const Page = lazy(loader)
    return { path: tool.slug, element: lazyRoute(Page) }
  }
  return { path: tool.slug, element: lazyRoute(GenericToolPage) }
})

const categoryRoutes = categorySlugs.map((slug) => ({
  path: slug,
  element: lazyRoute(CategoryPage, { pageSlug: slug }),
}))

const staticRoutes = staticWithoutCategories.map((pageKey) => ({
  path: pageKey,
  element: lazyRoute(PublicPage, { pageKey }),
}))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={`/${getStoredLanguage() || DEFAULT_LANGUAGE}`} replace />,
  },
  {
    path: '/:lang',
    element: <LanguageLayout />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: lazyRoute(HomePage) },
          { path: 'blog/:postSlug', element: lazyRoute(BlogPostPage) },
          { path: 'sitemap', element: lazyRoute(SitemapPage) },
          ...categoryRoutes,
          ...staticRoutes,
          ...toolRoutes,
          { path: '404', element: lazyRoute(NotFoundPage) },
          { path: '*', element: lazyRoute(NotFoundPage) },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to={`/${DEFAULT_LANGUAGE}/404`} replace /> },
])