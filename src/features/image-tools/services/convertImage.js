import { canvasToBlob, loadHtmlImage } from '../utils/imageHelpers'
import { IMAGE_MIME } from '@/constants/mime'

export async function convertToPng(file) {
  const url = URL.createObjectURL(file)
  try {
    const img = await loadHtmlImage(url)
    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('canvasUnsupported')
    ctx.drawImage(img, 0, 0)
    const blob = await canvasToBlob(canvas, IMAGE_MIME.png)
    return new File([blob], file.name.replace(/\.[^.]+$/, '.png'), { type: IMAGE_MIME.png })
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function convertToJpeg(file, backgroundColor = '#ffffff', quality = 0.92) {
  const url = URL.createObjectURL(file)
  try {
    const img = await loadHtmlImage(url)
    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('canvasUnsupported')
    ctx.fillStyle = backgroundColor
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0)
    const blob = await canvasToBlob(canvas, IMAGE_MIME.jpeg, quality)
    return new File([blob], file.name.replace(/\.[^.]+$/, '.jpg'), { type: IMAGE_MIME.jpeg })
  } finally {
    URL.revokeObjectURL(url)
  }
}