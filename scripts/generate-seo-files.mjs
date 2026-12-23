import { writeFileSync } from 'fs'
import path from 'path'
import { getSiteUrl, projectRoot } from './lib/loadEnv.mjs'
import { getAllLocalizedPaths, getHreflangClusters, LANGUAGE_CODES } from './lib/routes.mjs'

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function buildSitemap(siteUrl) {
  const lastmod = new Date().toISOString().slice(0, 10)
  const clusters = getHreflangClusters()
  const urls = []

  for (const cluster of clusters) {
    for (const localized of cluster.paths) {
      const loc = `${siteUrl}${localized}`
      const alternates = cluster.paths
        .map((altPath, i) => {
          const href = `${siteUrl}${altPath}`
          const hreflang = LANGUAGE_CODES[i]
          return `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(href)}" />`
        })
        .join('\n')
      const xDefault = `${siteUrl}${localizedPathForDefault(cluster.segment)}`
      urls.push(`  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(xDefault)}" />
  </url>`)
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}

function localizedPathForDefault(segment) {
  return segment ? `/en/${segment}` : '/en'
}

function buildRobots(siteUrl) {
  return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`
}

const paths = getAllLocalizedPaths()
const siteUrl = getSiteUrl()
const publicDir = path.join(projectRoot, 'public')

writeFileSync(path.join(publicDir, 'sitemap.xml'), buildSitemap(siteUrl), 'utf8')
writeFileSync(path.join(publicDir, 'robots.txt'), buildRobots(siteUrl), 'utf8')

console.log(`[seo] Wrote sitemap.xml (${paths.length} URLs, base ${siteUrl})`)
console.log('[seo] Wrote robots.txt')