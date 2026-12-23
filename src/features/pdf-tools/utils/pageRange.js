/**
 * Parse user page ranges like "1, 3-5, 8" into 0-based unique sorted indices.
 * @param {string} input
 * @param {number} pageCount
 * @returns {{ indices: number[] } | { errorKey: string }}
 */
export function parsePageRangeInput(input, pageCount) {
  const trimmed = input.trim()
  if (!trimmed) return { errorKey: 'invalidPageRange' }
  const parts = trimmed.split(',').map((p) => p.trim()).filter(Boolean)
  const indices = new Set()

  for (const part of parts) {
    if (part.includes('-')) {
      const [startS, endS] = part.split('-').map((s) => s.trim())
      const start = Number(startS)
      const end = Number(endS)
      if (!Number.isFinite(start) || !Number.isFinite(end) || start < 1 || end < start || end > pageCount) {
        return { errorKey: 'invalidPageRange' }
      }
      for (let p = start; p <= end; p += 1) indices.add(p - 1)
    } else {
      const page = Number(part)
      if (!Number.isFinite(page) || page < 1 || page > pageCount) return { errorKey: 'invalidPageRange' }
      indices.add(page - 1)
    }
  }

  return { indices: [...indices].sort((a, b) => a - b) }
}

export function formatPageList(indices) {
  return indices.map((i) => i + 1).join(', ')
}