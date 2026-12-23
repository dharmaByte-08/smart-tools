import { canvasToBlob, loadHtmlImage } from '../utils/imageHelpers'

export async function resizeImageFile(file, { width, height }) {
  const url = URL.createObjectURL(file)
  try {
    const img = await loadHtmlImage(url)
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(width))
    canvas.height = Math.max(1, Math.round(height))
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('canvasUnsupported')
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    const mime = file.type || 'image/png'
    const blob = await canvasToBlob(canvas, mime, mime === 'image/jpeg' ? 0.92 : undefined)
    return new File([blob], file.name, { type: mime })
  } finally {
    URL.revokeObjectURL(url)
  }
}