import { describe, expect, it } from 'vitest'
import { compressionPercent, formatBytes } from './formatBytes.js'

describe('formatBytes', () => {
  it('formats kilobytes', () => {
    expect(formatBytes(2048)).toBe('2.00 KB')
  })

  it('handles invalid input', () => {
    expect(formatBytes(-1)).toBe('—')
  })
})

describe('compressionPercent', () => {
  it('computes reduction', () => {
    expect(compressionPercent(100, 50)).toBe(50)
  })

  it('clamps to 0–100', () => {
    expect(compressionPercent(100, 150)).toBe(0)
  })
})