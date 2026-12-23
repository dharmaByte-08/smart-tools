import { IMAGE_MAX_BYTES } from '@/constants/fileLimits'

export function validateImageFile(file, { allowedMimes, maxBytes = IMAGE_MAX_BYTES }) {
  if (!file) {
    return { ok: false, errorKey: 'emptyFile' }
  }
  if (file.size === 0) {
    return { ok: false, errorKey: 'emptyFile' }
  }
  if (file.size > maxBytes) {
    return { ok: false, errorKey: 'fileTooLarge' }
  }
  const mime = file.type?.toLowerCase() || ''
  if (!allowedMimes.includes(mime)) {
    return { ok: false, errorKey: 'unsupportedFormat' }
  }
  return { ok: true }
}