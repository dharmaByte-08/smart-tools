import { describe, expect, it } from 'vitest'
import { analyzeText } from './textStats.js'

describe('analyzeText', () => {
  it('returns zeros for empty input', () => {
    expect(analyzeText('')).toMatchObject({ words: 0, chars: 0, readingTimeMin: 0 })
  })

  it('counts words and characters', () => {
    const stats = analyzeText('Hello world')
    expect(stats.words).toBe(2)
    expect(stats.chars).toBe(11)
    expect(stats.charsNoSpaces).toBe(10)
  })

  it('counts Unicode letters', () => {
    const stats = analyzeText('નમસ્તે hi 123')
    expect(stats.letters).toBeGreaterThan(0)
    expect(stats.digits).toBe(3)
  })
})