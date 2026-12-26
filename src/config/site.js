export const siteConfig = {
  name: 'SmartToolsHub',
  tagline: 'All Your Document & Image Tools in One Place',
  description:
    'Free online image, PDF, QR code, and text utilities. Process files in your browser with privacy-first tools in English, Gujarati, and Hindi.',
  url: import.meta.env.VITE_SITE_URL || 'http://localhost:5173',
  email: 'dharmendratech08@gmail.com',
  contactName: 'SmartToolsHub Support',
  mobile: '+91 9510735272',
  address: 'Gujarat, India',
  twitterHandle: '@smarttoolshub',
  /** Default Open Graph image (absolute URL built in SEOHead). */
  ogImagePath: '/og-default.svg',
}

/** True when siteConfig.email is a real mailbox (not a placeholder example domain). */
export function isVerifiedSupportEmail(email = siteConfig.email) {
  if (!email || typeof email !== 'string') return false
  const lower = email.toLowerCase()
  return !lower.includes('.example') && !lower.endsWith('@localhost')
}