import { readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '../..')

const LANGUAGE_CODES = ['en', 'gu', 'hi']

/** Slugs from tools registry without importing lucide-react in Node. */
export function getToolSlugs() {
  const file = path.join(root, 'src/config/tools.js')
  const src = readFileSync(file, 'utf8')
  const slugs = [...src.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])
  return [...new Set(slugs)]
}

export const STATIC_PAGE_SEGMENTS = [
  'about-us',
  'contact-us',
  'privacy-policy',
  'terms-and-conditions',
  'disclaimer',
  'cookie-policy',
  'faq',
  'tools',
  'image-tools',
  'pdf-tools',
  'qr-tools',
  'document-tools',
  'how-to-use',
  'blog',
  'how-it-works',
  'security-privacy',
  'supported-formats',
  'report-issue',
  'feature-request',
  'sitemap',
]

export const BLOG_POST_SEGMENTS = [
  'blog/compress-images-for-email',
  'blog/merge-pdfs-in-browser',
  'blog/text-to-pdf-gujarati-hindi',
  'blog/scan-qr-codes-safely',
]

/** Path segments after language code (empty string = language home). */
export function getPathSegments() {
  const toolSlugs = getToolSlugs().filter((s) => !STATIC_PAGE_SEGMENTS.includes(s))
  const segments = ['', ...STATIC_PAGE_SEGMENTS, ...toolSlugs, ...BLOG_POST_SEGMENTS]
  return [...new Set(segments)]
}

export function localizedPath(lang, segment) {
  return segment ? `/${lang}/${segment}` : `/${lang}`
}

export function getAllLocalizedPaths() {
  const segments = getPathSegments()
  return LANGUAGE_CODES.flatMap((lang) => segments.map((seg) => localizedPath(lang, seg)))
}

/** Group alternates for hreflang sitemap clusters. */
export function getHreflangClusters() {
  const segments = getPathSegments()
  return segments.map((segment) => ({
    segment,
    paths: LANGUAGE_CODES.map((lang) => localizedPath(lang, segment)),
  }))
}

export { LANGUAGE_CODES }