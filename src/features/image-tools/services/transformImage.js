import { canvasToBlob, loadHtmlImage } from '../utils/imageHelpers'

export async function transformImage(file, { rotation = 0, flipH = false, flipV = false }, mimeOverride) {
  const url = URL.createObjectURL(file)
  try {
    const img = await loadHtmlImage(url)
    const rot = ((rotation % 360) + 360) % 360
    const swap = rot === 90 || rot === 270
    const canvas = document.createElement('canvas')
    canvas.width = swap ? img.naturalHeight : img.naturalWidth
    canvas.height = swap ? img.naturalWidth : img.naturalHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('canvasUnsupported')
    ctx.translate(canvas.width / 2, canvas.height / 2)
    ctx.rotate((rot * Math.PI) / 180)
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1)
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2)
    const mime = mimeOverride || file.type || 'image/png'
    const blob = await canvasToBlob(canvas, mime, mime === 'image/jpeg' ? 0.92 : undefined)
    return new File([blob], file.name, { type: mime })
  } finally {
    URL.revokeObjectURL(url)
  }
}