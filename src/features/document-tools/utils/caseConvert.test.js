import { describe, expect, it } from 'vitest'
import { convertCase } from './caseConvert.js'

describe('convertCase', () => {
  it('uppercases text', () => {
    expect(convertCase('Hello', 'upper')).toBe('HELLO')
  })

  it('title-cases words', () => {
    expect(convertCase('hello world', 'title')).toBe('Hello World')
  })

  it('returns original text for unknown mode', () => {
    expect(convertCase('Hello', 'unknown')).toBe('Hello')
  })
})