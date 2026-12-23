/** Maps tool slugs to related blog guide post slugs (i18n `blog` namespace). */
export const TOOL_GUIDE_SLUGS = {
  'image-compressor': ['compress-images-for-email'],
  'image-resizer': ['compress-images-for-email'],
  'jpg-to-png': ['compress-images-for-email'],
  'png-to-jpg': ['compress-images-for-email'],
  'image-cropper': ['compress-images-for-email'],
  'image-rotator': ['compress-images-for-email'],
  'pdf-merge': ['merge-pdfs-in-browser'],
  'pdf-split': ['merge-pdfs-in-browser'],
  'pdf-compressor': ['merge-pdfs-in-browser'],
  'pdf-to-jpg': ['merge-pdfs-in-browser'],
  'jpg-to-pdf': ['merge-pdfs-in-browser'],
  'pdf-rotate': ['merge-pdfs-in-browser'],
  'pdf-page-extractor': ['merge-pdfs-in-browser'],
  'pdf-page-organizer': ['merge-pdfs-in-browser'],
  'pdf-watermark': ['merge-pdfs-in-browser'],
  'pdf-page-remover': ['merge-pdfs-in-browser'],
  'text-to-pdf': ['text-to-pdf-gujarati-hindi'],
  'word-counter': ['text-to-pdf-gujarati-hindi'],
  'character-counter': ['text-to-pdf-gujarati-hindi'],
  'text-case-converter': ['text-to-pdf-gujarati-hindi'],
  'remove-extra-spaces': ['text-to-pdf-gujarati-hindi'],
  'qr-code-scanner': ['scan-qr-codes-safely'],
  'qr-code-generator': ['scan-qr-codes-safely'],
  'wifi-qr-generator': ['scan-qr-codes-safely'],
  'contact-qr-generator': ['scan-qr-codes-safely'],
}

export function getGuidesForToolSlug(slug) {
  return TOOL_GUIDE_SLUGS[slug] ?? []
}