import { PDFDocument } from 'pdf-lib'

export async function mergePdfFiles(files, onProgress) {
  const merged = await PDFDocument.create()
  for (let fi = 0; fi < files.length; fi += 1) {
    const file = files[fi]
    onProgress?.(fi + 1, files.length)
    const bytes = await file.arrayBuffer()
    const src = await PDFDocument.load(bytes)
    const pages = await merged.copyPages(src, src.getPageIndices())
    pages.forEach((p) => merged.addPage(p))
  }
  return merged.save({ useObjectStreams: true })
}