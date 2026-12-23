import { PDFDocument } from 'pdf-lib'

export async function loadPdfFromArrayBuffer(buffer) {
  return PDFDocument.load(buffer, { ignoreEncryption: false })
}

export async function loadPdfFromFile(file) {
  const buffer = await file.arrayBuffer()
  return { pdf: await loadPdfFromArrayBuffer(buffer), buffer }
}

export async function savePdf(pdfDoc) {
  return pdfDoc.save({ useObjectStreams: true })
}