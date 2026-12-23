import { saveAs } from 'file-saver'

export function loadHtmlImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('decodeFailed'))
    img.src = src
  })
}

export async function decodeImageFile(file) {
  const url = URL.createObjectURL(file)
  try {
    const img = await loadHtmlImage(url)
    return { img, previewUrl: url, width: img.naturalWidth, height: img.naturalHeight }
  } catch (err) {
    URL.revokeObjectURL(url)
    throw err
  }
}

export function canvasToBlob(canvas, mimeType, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error('blobFailed'))
        else resolve(blob)
      },
      mimeType,
      quality
    )
  })
}

export async function drawImageToCanvas(img, width, height, transform) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvasUnsupported')

  if (transform) {
    ctx.save()
    transform(ctx, width, height)
  }

  ctx.drawImage(img, 0, 0, width, height)

  if (transform) ctx.restore()
  return canvas
}

export function downloadBlob(blob, filename) {
  saveAs(blob, filename)
}

export function revokeIfBlobUrl(url) {
  if (url?.startsWith('blob:')) URL.revokeObjectURL(url)
}

export function outputName(baseName, ext) {
  const stem = baseName.replace(/\.[^.]+$/, '') || 'image'
  return `${stem}-smarttools.${ext}`
}