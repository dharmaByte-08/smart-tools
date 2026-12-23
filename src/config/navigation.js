export const mainNavLinks = [
  { id: 'home', path: '', i18nKey: 'nav.home' },
  { id: 'imageTools', path: 'image-tools', i18nKey: 'nav.imageTools' },
  { id: 'pdfTools', path: 'pdf-tools', i18nKey: 'nav.pdfTools' },
  { id: 'qrTools', path: 'qr-tools', i18nKey: 'nav.qrTools' },
  { id: 'blog', path: 'blog', i18nKey: 'nav.blog' },
  { id: 'about', path: 'about-us', i18nKey: 'nav.about' },
]

export const footerLinkGroups = [
  {
    titleKey: 'footer.tools',
    links: [
      { path: 'tools', i18nKey: 'nav.allTools' },
      { path: 'image-tools', i18nKey: 'nav.imageTools' },
      { path: 'pdf-tools', i18nKey: 'nav.pdfTools' },
      { path: 'qr-tools', i18nKey: 'nav.qrTools' },
      { path: 'document-tools', i18nKey: 'nav.documentTools' },
    ],
  },
  {
    titleKey: 'footer.company',
    links: [
      { path: 'about-us', i18nKey: 'nav.about' },
      { path: 'contact-us', i18nKey: 'nav.contact' },
      { path: 'how-it-works', i18nKey: 'nav.howItWorks' },
      { path: 'blog', i18nKey: 'nav.blog' },
      { path: 'faq', i18nKey: 'nav.faq' },
    ],
  },
  {
    titleKey: 'footer.legal',
    links: [
      { path: 'privacy-policy', i18nKey: 'nav.privacy' },
      { path: 'terms-and-conditions', i18nKey: 'nav.terms' },
      { path: 'disclaimer', i18nKey: 'nav.disclaimer' },
      { path: 'cookie-policy', i18nKey: 'nav.cookies' },
      { path: 'security-privacy', i18nKey: 'nav.security' },
    ],
  },
  {
    titleKey: 'footer.support',
    links: [
      { path: 'how-to-use', i18nKey: 'nav.howToUse' },
      { path: 'supported-formats', i18nKey: 'nav.formats' },
      { path: 'sitemap', i18nKey: 'nav.sitemap' },
      { path: 'report-issue', i18nKey: 'nav.reportIssue' },
      { path: 'feature-request', i18nKey: 'nav.featureRequest' },
    ],
  },
]

export const staticPages = [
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