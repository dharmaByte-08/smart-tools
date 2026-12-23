export const QR_TYPES = ['url', 'text', 'email', 'phone', 'custom']

export function buildQrPayload(type, values) {
  const trimmed = (values.content || '').trim()
  if (!trimmed && type !== 'email') return ''

  switch (type) {
    case 'url': {
      if (/^https?:\/\//i.test(trimmed)) return trimmed
      return `https://${trimmed}`
    }
    case 'text':
      return trimmed
    case 'email': {
      const subject = encodeURIComponent(values.subject || '')
      const body = encodeURIComponent(values.body || '')
      const addr = (values.content || '').trim()
      if (!addr) return ''
      let mailto = `mailto:${addr}`
      if (subject || body) mailto += `?${subject ? `subject=${subject}` : ''}${subject && body ? '&' : ''}${body ? `body=${body}` : ''}`
      return mailto
    }
    case 'phone':
      return `tel:${trimmed.replace(/\s/g, '')}`
    case 'custom':
    default:
      return trimmed
  }
}