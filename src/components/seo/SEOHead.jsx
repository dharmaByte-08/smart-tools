import { Helmet } from 'react-helmet-async'
import { siteConfig } from '@/config/site'
import { LANGUAGES } from '@/config/languages'
import { getCanonicalUrl } from '@/utils/paths'

const OPEN_GRAPH_LOCALE = {
  en: 'en_US',
  gu: 'gu_IN',
  hi: 'hi_IN',
}

function normalizeJsonLd(jsonLd) {
  if (!jsonLd) return []
  return Array.isArray(jsonLd) ? jsonLd : [jsonLd]
}

export function SEOHead({
  title,
  description,
  path = '',
  noIndex = false,
  jsonLd = null,
  ogType = 'website',
  ogImagePath = siteConfig.ogImagePath,
}) {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name
  const metaDescription = description || siteConfig.description
  const canonical = getCanonicalUrl(path)
  const ogImage = getCanonicalUrl(ogImagePath)

  const segments = path.replace(/^\//, '').split('/').filter(Boolean)
  const pathWithoutLang = segments.length > 1 ? segments.slice(1).join('/') : ''
  const lang = segments[0] || 'en'
  const ogLocale = OPEN_GRAPH_LOCALE[lang] || lang

  const schemas = normalizeJsonLd(jsonLd)

  return (
    <Helmet>
      <html lang={lang} />
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonical} />
      {noIndex && <meta name="robots" content="noindex,nofollow" />}

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content={ogLocale} />
      {LANGUAGES.filter((language) => language.code !== lang).map((language) => (
        <meta
          key={`og-alt-${language.code}`}
          property="og:locale:alternate"
          content={OPEN_GRAPH_LOCALE[language.code] || language.code}
        />
      ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={siteConfig.twitterHandle} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />

      {LANGUAGES.map((language) => {
        const localizedPath = `/${language.code}${pathWithoutLang ? `/${pathWithoutLang}` : ''}`
        return (
          <link
            key={language.code}
            rel="alternate"
            hrefLang={language.code}
            href={getCanonicalUrl(localizedPath)}
          />
        )
      })}
      <link rel="alternate" hrefLang="x-default" href={getCanonicalUrl(`/en${pathWithoutLang ? `/${pathWithoutLang}` : ''}`)} />

      {schemas.map((schema, index) => (
        <script key={`jsonld-${index}`} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}