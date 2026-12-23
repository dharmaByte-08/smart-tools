export function analyzeText(text = '') {
  const chars = text.length
  const charsNoSpaces = text.replace(/\s/g, '').length
  const trimmed = text.trim()
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0
  const sentenceMatches = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)
  const sentences = sentenceMatches ? sentenceMatches.filter((s) => s.trim()).length : trimmed ? 1 : 0
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim()).length || (trimmed ? 1 : 0)
  const letters = (text.match(/\p{L}/gu) || []).length
  const digits = (text.match(/\d/g) || []).length
  const spaces = (text.match(/\s/g) || []).length
  const readingTimeMin = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200))

  return {
    chars,
    charsNoSpaces,
    words,
    sentences,
    paragraphs,
    letters,
    digits,
    spaces,
    readingTimeMin,
  }
}