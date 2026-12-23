import QRCode from 'qrcode'

export async function generateQrDataUrl(text, { width = 320, margin = 2, errorCorrectionLevel = 'M' } = {}) {
  if (!text) throw new Error('emptyPayload')
  return QRCode.toDataURL(text, { width, margin, errorCorrectionLevel, type: 'image/png' })
}

export async function generateQrSvg(text, options = {}) {
  if (!text) throw new Error('emptyPayload')
  return QRCode.toString(text, {
    type: 'svg',
    margin: options.margin ?? 2,
    errorCorrectionLevel: options.errorCorrectionLevel ?? 'M',
  })
}

export function dataUrlToBlob(dataUrl) {
  const [header, body] = dataUrl.split(',')
  const mime = header.match(/:(.*?);/)?.[1] || 'image/png'
  const binary = atob(body)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i)
  return new Blob([bytes], { type: mime })
}