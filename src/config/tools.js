export const TOOL_CATEGORIES = {
  image: { id: 'image', slug: 'image-tools', color: 'emerald' },
  pdf: { id: 'pdf', slug: 'pdf-tools', color: 'rose' },
  qr: { id: 'qr', slug: 'qr-tools', color: 'violet' },
  document: { id: 'document', slug: 'document-tools', color: 'sky' },
}

export const toolsRegistry = [
  {
    id: 'imageCompressor',
    slug: 'image-compressor',
    category: 'image',
    iconName: 'shrink',
    popular: true,
    i18nKey: 'imageCompressor',
  },
  {
    id: 'imageResizer',
    slug: 'image-resizer',
    category: 'image',
    iconName: 'scaling',
    popular: true,
    i18nKey: 'imageResizer',
  },
  {
    id: 'jpgToPng',
    slug: 'jpg-to-png',
    category: 'image',
    iconName: 'arrow-right-left',
    i18nKey: 'jpgToPng',
  },
  {
    id: 'pngToJpg',
    slug: 'png-to-jpg',
    category: 'image',
    iconName: 'arrow-right-left',
    i18nKey: 'pngToJpg',
  },
  {
    id: 'imageCropper',
    slug: 'image-cropper',
    category: 'image',
    iconName: 'crop',
    popular: true,
    i18nKey: 'imageCropper',
  },
  {
    id: 'imageRotator',
    slug: 'image-rotator',
    category: 'image',
    iconName: 'rotate-cw',
    i18nKey: 'imageRotator',
  },
  {
    id: 'pdfMerge',
    slug: 'pdf-merge',
    category: 'pdf',
    iconName: 'files',
    popular: true,
    i18nKey: 'pdfMerge',
  },
  {
    id: 'pdfSplit',
    slug: 'pdf-split',
    category: 'pdf',
    iconName: 'split',
    i18nKey: 'pdfSplit',
  },
  {
    id: 'pdfToJpg',
    slug: 'pdf-to-jpg',
    category: 'pdf',
    iconName: 'image-down',
    popular: true,
    i18nKey: 'pdfToJpg',
  },
  {
    id: 'jpgToPdf',
    slug: 'jpg-to-pdf',
    category: 'pdf',
    iconName: 'file-image',
    i18nKey: 'jpgToPdf',
  },
  {
    id: 'pdfCompressor',
    slug: 'pdf-compressor',
    category: 'pdf',
    iconName: 'minimize-2',
    i18nKey: 'pdfCompressor',
  },
  {
    id: 'pdfRotate',
    slug: 'pdf-rotate',
    category: 'pdf',
    iconName: 'rotate-ccw',
    i18nKey: 'pdfRotate',
  },
  {
    id: 'pdfPageExtractor',
    slug: 'pdf-page-extractor',
    category: 'pdf',
    iconName: 'file-output',
    i18nKey: 'pdfPageExtractor',
  },
  {
    id: 'pdfPageOrganizer',
    slug: 'pdf-page-organizer',
    category: 'pdf',
    iconName: 'layout-grid',
    i18nKey: 'pdfPageOrganizer',
  },
  {
    id: 'pdfWatermark',
    slug: 'pdf-watermark',
    category: 'pdf',
    iconName: 'stamp',
    i18nKey: 'pdfWatermark',
  },
  {
    id: 'pdfPageRemover',
    slug: 'pdf-page-remover',
    category: 'pdf',
    iconName: 'trash-2',
    i18nKey: 'pdfPageRemover',
  },
  {
    id: 'qrGenerator',
    slug: 'qr-code-generator',
    category: 'qr',
    iconName: 'qr-code',
    popular: true,
    i18nKey: 'qrGenerator',
  },
  {
    id: 'qrScanner',
    slug: 'qr-code-scanner',
    category: 'qr',
    iconName: 'scan-line',
    i18nKey: 'qrScanner',
  },
  {
    id: 'wifiQr',
    slug: 'wifi-qr-generator',
    category: 'qr',
    iconName: 'wifi',
    i18nKey: 'wifiQr',
  },
  {
    id: 'contactQr',
    slug: 'contact-qr-generator',
    category: 'qr',
    iconName: 'contact-round',
    i18nKey: 'contactQr',
  },
  {
    id: 'wordCounter',
    slug: 'word-counter',
    category: 'document',
    iconName: 'hash',
    popular: true,
    i18nKey: 'wordCounter',
  },
  {
    id: 'characterCounter',
    slug: 'character-counter',
    category: 'document',
    iconName: 'case-sensitive',
    i18nKey: 'characterCounter',
  },
  {
    id: 'textCaseConverter',
    slug: 'text-case-converter',
    category: 'document',
    iconName: 'type',
    i18nKey: 'textCaseConverter',
  },
  {
    id: 'removeExtraSpaces',
    slug: 'remove-extra-spaces',
    category: 'document',
    iconName: 'align-left',
    i18nKey: 'removeExtraSpaces',
  },
  {
    id: 'textToPdf',
    slug: 'text-to-pdf',
    category: 'document',
    iconName: 'file-type',
    popular: true,
    i18nKey: 'textToPdf',
  },
]

export function getToolBySlug(slug) {
  return toolsRegistry.find((t) => t.slug === slug)
}

export function getToolsByCategory(categoryId) {
  return toolsRegistry.filter((t) => t.category === categoryId)
}

export function getPopularTools(limit = 8) {
  return toolsRegistry.filter((t) => t.popular).slice(0, limit)
}

export function getRelatedTools(tool, limit = 4) {
  return toolsRegistry
    .filter((t) => t.category === tool.category && t.id !== tool.id)
    .slice(0, limit)
}