import { saveAs } from 'file-saver'
import { formatBytes } from '@/features/image-tools/utils/formatBytes'

export function downloadPdfBytes(bytes, filename = 'document.pdf') {
  const name = filename.toLowerCase().endsWith('.pdf') ? filename : `${filename}.pdf`
  const blob = new Blob([bytes], { type: 'application/pdf' })
  saveAs(blob, name)
}

export async function downloadZipEntries(entries, zipFilename = 'pdf-files.zip') {
  const { default: JSZip } = await import('jszip')
  const zip = new JSZip()
  entries.forEach(({ filename, bytes }) => zip.file(filename, bytes))
  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, zipFilename)
}

export { formatBytes }

export function pdfErrorKey(err) {
  const msg = err?.message?.toLowerCase() || ''
  if (msg.includes('encrypt') || msg.includes('password')) return 'pdfEncrypted'
  if (msg.includes('nopagesleft')) return 'noPagesLeft'
  if (msg.includes('emptytext')) return 'emptyText'
  if (msg.includes('fontloadfailed')) return 'fontLoadFailed'
  if (msg.includes('invalid') || msg.includes('parse')) return 'invalidPdf'
  return 'processingFailed'
}