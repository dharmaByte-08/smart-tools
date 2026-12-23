export function detectPrimaryScript(text) {
  if (/[\u0A80-\u0AFF]/.test(text)) return 'gujarati'
  if (/[\u0900-\u097F]/.test(text)) return 'devanagari'
  return 'latin'
}

export const FONT_FILES = {
  latin: '/fonts/NotoSans-Regular.ttf',
  gujarati: '/fonts/NotoSansGujarati-Regular.ttf',
  devanagari: '/fonts/NotoSansDevanagari-Regular.ttf',
}