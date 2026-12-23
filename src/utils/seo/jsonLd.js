import { siteConfig, isVerifiedSupportEmail } from '@/config/site'
import { getCanonicalUrl } from '@/utils/paths'

export function buildWebSiteSchema(lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: getCanonicalUrl(`/${lang}`),
    description: siteConfig.description,
    inLanguage: lang,
    publisher: { '@type': 'Organization', name: siteConfig.name, url: getCanonicalUrl('/en') },
  }
}

export function buildOrganizationSchema() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: getCanonicalUrl('/en'),
    logo: getCanonicalUrl(siteConfig.ogImagePath),
  }
  if (isVerifiedSupportEmail()) {
    org.email = siteConfig.email
  }
  return org
}

export function buildWebApplicationSchema({ name, description, url }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  }
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function buildFaqPageSchema(faqItems) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildArticleSchema({
  title,
  description,
  url,
  datePublished,
  dateModified = datePublished,
  lang,
  imageUrl = getCanonicalUrl(siteConfig.ogImagePath),
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished,
    dateModified,
    image: [imageUrl],
    inLanguage: lang,
    author: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: getCanonicalUrl('/en'),
      logo: {
        '@type': 'ImageObject',
        url: getCanonicalUrl(siteConfig.ogImagePath),
      },
    },
  }
}