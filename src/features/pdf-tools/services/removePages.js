import { PDFDocument } from 'pdf-lib'

export async function removePdfPages(buffer, indicesToRemove) {
  const remove = new Set(indicesToRemove)
  const src = await PDFDocument.load(buffer)
  const keep = src.getPageIndices().filter((i) => !remove.has(i))
  if (keep.length === 0) throw new Error('noPagesLeft')
  const out = await PDFDocument.create()
  const pages = await out.copyPages(src, keep)
  pages.forEach((p) => out.addPage(p))
  return out.save({ useObjectStreams: true })
}