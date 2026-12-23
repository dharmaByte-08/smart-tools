import { loadPdfFromArrayBuffer, savePdf } from './pdfLibLoad'

/**
 * Browser-side PDF "compression" — often minimal. Re-saves with object streams.
 */
export async function optimizePdf(buffer) {
  const pdf = await loadPdfFromArrayBuffer(buffer)
  return savePdf(pdf)
}