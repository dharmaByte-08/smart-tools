import { PDFDocument } from 'pdf-lib'

/** @param {number[]} order - 0-based page order from source */
export async function reorderPdfPages(buffer, order) {
  const src = await PDFDocument.load(buffer)
  const out = await PDFDocument.create()
  const pages = await out.copyPages(src, order)
  pages.forEach((p) => out.addPage(p))
  return out.save({ useObjectStreams: true })
}