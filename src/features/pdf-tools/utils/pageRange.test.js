import { describe, expect, it } from 'vitest'
import { formatPageList, parsePageRangeInput } from './pageRange.js'

describe('parsePageRangeInput', () => {
  it('parses single pages and ranges', () => {
    const result = parsePageRangeInput('1, 3-5', 10)
    expect(result.indices).toEqual([0, 2, 3, 4])
  })

  it('rejects out-of-range pages', () => {
    expect(parsePageRangeInput('12', 5)).toEqual({ errorKey: 'invalidPageRange' })
  })

  it('rejects empty input', () => {
    expect(parsePageRangeInput('   ', 3)).toEqual({ errorKey: 'invalidPageRange' })
  })
})

describe('formatPageList', () => {
  it('converts to 1-based list', () => {
    expect(formatPageList([0, 2, 4])).toBe('1, 3, 5')
  })
})