export const WIFI_SECURITY = ['WPA', 'WEP', 'nopass']

/** Escape special chars per Wi-Fi QR format */
function esc(value) {
  return String(value || '').replace(/([\\;,"])/g, '\\$1')
}

export function buildWifiQrPayload({ ssid, password, security, hidden }) {
  const ssidClean = (ssid || '').trim()
  if (!ssidClean) return ''
  const type = WIFI_SECURITY.includes(security) ? security : 'WPA'
  const parts = [`WIFI:T:${type}`, `S:${esc(ssidClean)}`]
  if (type !== 'nopass') parts.push(`P:${esc(password || '')}`)
  if (hidden) parts.push('H:true')
  return `${parts.join(';')};;`
}