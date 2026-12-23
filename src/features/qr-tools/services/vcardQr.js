function line(key, value) {
  const v = (value || '').trim()
  if (!v) return ''
  return `${key}:${v.replace(/\n/g, ' ')}`
}

export function buildVCardPayload({ name, phone, email, company, website, address }) {
  const fn = (name || '').trim()
  if (!fn) return ''
  const rows = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    line('FN', fn),
    line('N', fn),
    line('TEL;TYPE=CELL', phone),
    line('EMAIL', email),
    line('ORG', company),
    line('URL', website),
    line('ADR;TYPE=HOME', address),
    'END:VCARD',
  ].filter(Boolean)
  return rows.join('\n')
}