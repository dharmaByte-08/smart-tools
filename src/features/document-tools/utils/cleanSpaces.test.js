import { describe, expect, it } from 'vitest'
import { removeExtraSpaces } from './cleanSpaces.js'

describe('removeExtraSpaces', () => {
  it('collapses horizontal spaces', () => {
    expect(removeExtraSpaces('hello    world')).toBe('hello world')
  })

  it('limits consecutive blank lines', () => {
    expect(removeExtraSpaces('a\n\n\n\nb')).toBe('a\n\nb')
  })
})