import { footerLinkGroups } from '@/config/navigation'
import { toolsRegistry } from '@/config/tools'
import { BLOG_POST_SLUGS } from '@/config/blog'

export const SITEMAP_TOOLS_HUB_PATHS = ['image-tools', 'pdf-tools', 'qr-tools', 'document-tools']

function findFooterGroup(titleKey) {
  return footerLinkGroups.find((group) => group.titleKey === titleKey)?.links ?? []
}

/** Data for the human-readable sitemap page (single source from existing config). */
export function getHumanSitemapStructure() {
  return {
    home: [{ path: '', i18nKey: 'nav.home' }],
    toolsHub: SITEMAP_TOOLS_HUB_PATHS.map((path) => {
      const navKey = {
        'image-tools': 'nav.imageTools',
        'pdf-tools': 'nav.pdfTools',
        'qr-tools': 'nav.qrTools',
        'document-tools': 'nav.documentTools',
      }[path]
      return { path, i18nKey: navKey }
    }),
    allTools: [
      { path: 'tools', i18nKey: 'nav.allTools' },
      ...toolsRegistry.map((tool) => ({ path: tool.slug, toolI18nKey: tool.i18nKey })),
    ],
    guides: [
      { path: 'blog', i18nKey: 'nav.blog' },
      ...BLOG_POST_SLUGS.map((slug) => ({ path: `blog/${slug}`, blogPostSlug: slug })),
    ],
    company: findFooterGroup('footer.company'),
    support: findFooterGroup('footer.support'),
    legal: findFooterGroup('footer.legal'),
  }
}