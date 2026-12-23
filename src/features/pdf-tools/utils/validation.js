import { PDF_MAX_BYTES } from '@/constants/fileLimits'

const PDF_MIME = 'application/pdf'

export function validatePdfFile(file, { maxBytes = PDF_MAX_BYTES } = {}) {
  if (!file) return { ok: false, errorKey: 'emptyFile' }
  if (file.size === 0) return { ok: false, errorKey: 'emptyFile' }
  if (file.size > maxBytes) return { ok: false, errorKey: 'fileTooLarge' }
  const type = (file.type || '').toLowerCase()
  const name = file.name?.toLowerCase() || ''
  if (type !== PDF_MIME && !name.endsWith('.pdf')) {
    return { ok: false, errorKey: 'unsupportedFormat' }
  }
  return { ok: true }
}

export function validateImageFilesForPdf(files, { allowedMimes, maxBytes }) {
  if (!files?.length) return { ok: false, errorKey: 'emptyFile' }
  for (const file of files) {
    if (file.size > maxBytes) return { ok: false, errorKey: 'fileTooLarge' }
    if (!allowedMimes.includes(file.type?.toLowerCase())) {
      return { ok: false, errorKey: 'unsupportedFormat' }
    }
  }
  return { ok: true }
}