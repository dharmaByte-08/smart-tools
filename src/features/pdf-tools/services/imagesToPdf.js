import { PDFDocument, PageSizes } from 'pdf-lib'
import { convertToPng } from '@/features/image-tools/services/convertImage'

const PAGE_SIZES = {
  a4: PageSizes.A4,
  letter: PageSizes.Letter,
}

export async function imagesToPdf(files, { pageSize = 'a4', portrait = true, margin = 36 }) {
  const pdf = await PDFDocument.create()
  const [baseW, baseH] = PAGE_SIZES[pageSize] || PageSizes.A4
  const [pageW, pageH] = portrait ? [baseW, baseH] : [baseH, baseW]

  for (const file of files) {
    let bytes = new Uint8Array(await file.arrayBuffer())
    let embedded
    const type = (file.type || '').toLowerCase()
    if (type === 'image/jpeg' || type === 'image/jpg') {
      embedded = await pdf.embedJpg(bytes)
    } else if (type === 'image/webp') {
      const pngFile = await convertToPng(file)
      bytes = new Uint8Array(await pngFile.arrayBuffer())
      embedded = await pdf.embedPng(bytes)
    } else {
      embedded = await pdf.embedPng(bytes)
    }
    const page = pdf.addPage([pageW, pageH])
    const maxW = pageW - margin * 2
    const maxH = pageH - margin * 2
    const scale = Math.min(maxW / embedded.width, maxH / embedded.height, 1)
    const w = embedded.width * scale
    const h = embedded.height * scale
    const x = (pageW - w) / 2
    const y = (pageH - h) / 2
    page.drawImage(embedded, { x, y, width: w, height: h })
  }

  return pdf.save({ useObjectStreams: true })
}