import { degrees, rgb } from 'pdf-lib'
import { loadPdfFromArrayBuffer, savePdf } from './pdfLibLoad'

const POSITIONS = {
  center: (w, h) => ({ x: w / 2, y: h / 2 }),
  'top-left': (_w, h) => ({ x: 48, y: h - 48 }),
  'top-right': (w, h) => ({ x: w - 48, y: h - 48 }),
  'bottom-left': () => ({ x: 48, y: 48 }),
  'bottom-right': (w) => ({ x: w - 48, y: 48 }),
}

export async function addTextWatermark(buffer, { text, fontSize, opacity, position, rotation }) {
  const pdf = await loadPdfFromArrayBuffer(buffer)
  const pages = pdf.getPages()
  const posFn = POSITIONS[position] || POSITIONS.center

  pages.forEach((page) => {
    const { width, height } = page.getSize()
    const { x, y } = posFn(width, height)
    const textWidth = fontSize * text.length * 0.5
    page.drawText(text, {
      x: position === 'center' ? x - textWidth / 2 : x,
      y,
      size: fontSize,
      opacity,
      rotate: degrees(rotation),
      color: rgb(0.4, 0.4, 0.4),
    })
  })

  return savePdf(pdf)
}