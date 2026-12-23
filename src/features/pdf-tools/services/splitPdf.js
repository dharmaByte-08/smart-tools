import { PDFDocument } from 'pdf-lib'

/** @returns {Array<{ filename: string, bytes: Uint8Array }>} */
export async function splitPdfToSeparateFiles(buffer, baseName, pageCount, onProgress) {
  const src = await PDFDocument.load(buffer)
  const results = []
  for (let i = 0; i < pageCount; i += 1) {
    onProgress?.(i + 1, pageCount)
    const out = await PDFDocument.create()
    const [page] = await out.copyPages(src, [i])
    out.addPage(page)
    const bytes = await out.save()
    results.push({ filename: `${baseName}-page-${i + 1}.pdf`, bytes })
  }
  return results
}

export async function extractPagesToPdf(buffer, pageIndices) {
  const src = await PDFDocument.load(buffer)
  const out = await PDFDocument.create()
  const pages = await out.copyPages(src, pageIndices)
  pages.forEach((p) => out.addPage(p))
  return out.save({ useObjectStreams: true })
}