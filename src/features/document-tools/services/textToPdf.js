import { PDFDocument, PageSizes } from 'pdf-lib'
import { FONT_FILES, detectPrimaryScript } from '../utils/scriptDetect'

const PAGE_MAP = { a4: PageSizes.A4, letter: PageSizes.Letter }

const fontCache = new Map()

async function loadFontBytes(script) {
  const key = script
  if (fontCache.has(key)) return fontCache.get(key)
  const path = FONT_FILES[script] || FONT_FILES.latin
  const res = await fetch(path)
  if (!res.ok) throw new Error('fontLoadFailed')
  const bytes = new Uint8Array(await res.arrayBuffer())
  fontCache.set(key, bytes)
  return bytes
}

function wrapParagraph(para, font, fontSize, maxWidth) {
  if (!para.trim()) return ['']
  const hasSpaces = /\s/.test(para)
  const lines = []
  if (!hasSpaces) {
    let chunk = ''
    for (const ch of [...para]) {
      const test = chunk + ch
      if (font.widthOfTextAtSize(test, fontSize) > maxWidth && chunk) {
        lines.push(chunk)
        chunk = ch
      } else chunk = test
    }
    if (chunk) lines.push(chunk)
    return lines
  }

  const words = para.split(/\s+/)
  let line = ''
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (font.widthOfTextAtSize(test, fontSize) > maxWidth && line) {
      lines.push(line)
      line = word
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

function layoutLines(text, font, fontSize, maxWidth) {
  const lines = []
  for (const para of text.split('\n')) {
    lines.push(...wrapParagraph(para, font, fontSize, maxWidth))
  }
  return lines
}

export async function textToPdf(
  text,
  {
    pageSize = 'a4',
    portrait = true,
    margin = 56,
    fontSize = 12,
    fontScript = 'auto',
  } = {}
) {
  if (!text.trim()) throw new Error('emptyText')
  const script = fontScript === 'auto' ? detectPrimaryScript(text) : fontScript
  const fontBytes = await loadFontBytes(script)
  const pdf = await PDFDocument.create()
  const font = await pdf.embedFont(fontBytes)

  const [baseW, baseH] = PAGE_MAP[pageSize] || PageSizes.A4
  const [pageW, pageH] = portrait ? [baseW, baseH] : [baseH, baseW]
  const maxWidth = pageW - margin * 2
  const lineHeight = fontSize * 1.45
  const lines = layoutLines(text, font, fontSize, maxWidth)

  let page = pdf.addPage([pageW, pageH])
  let y = pageH - margin

  lines.forEach((line) => {
    if (y < margin + lineHeight) {
      page = pdf.addPage([pageW, pageH])
      y = pageH - margin
    }
    page.drawText(line, { x: margin, y: y - fontSize, size: fontSize, font })
    y -= lineHeight
  })

  return pdf.save({ useObjectStreams: true })
}