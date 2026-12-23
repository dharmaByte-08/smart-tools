import { degrees } from 'pdf-lib'
import { loadPdfFromArrayBuffer, savePdf } from './pdfLibLoad'

export async function rotatePdfPages(buffer, pageIndices, rotationDegrees) {
  const pdf = await loadPdfFromArrayBuffer(buffer)
  const pages = pdf.getPages()
  const rot = ((rotationDegrees % 360) + 360) % 360
  pageIndices.forEach((idx) => {
    const page = pages[idx]
    if (!page) return
    const current = page.getRotation().angle
    page.setRotation(degrees(current + rot))
  })
  return savePdf(pdf)
}