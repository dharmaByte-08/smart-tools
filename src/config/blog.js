/** Blog post slugs — content lives in i18n `blog` namespace per slug. */
export const BLOG_POST_SLUGS = [
  'compress-images-for-email',
  'merge-pdfs-in-browser',
  'text-to-pdf-gujarati-hindi',
  'scan-qr-codes-safely',
]

export function isValidBlogSlug(slug) {
  return BLOG_POST_SLUGS.includes(slug)
}