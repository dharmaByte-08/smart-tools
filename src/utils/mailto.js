import { siteConfig } from '@/config/site'

export function buildMailtoUrl({ subject, body, email = siteConfig.email }) {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString()
  return query ? `mailto:${email}?${query}` : `mailto:${email}`
}

export function openMailto(options) {
  window.location.href = buildMailtoUrl(options)
}