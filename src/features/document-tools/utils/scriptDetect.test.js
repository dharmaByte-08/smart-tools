import { describe, expect, it } from 'vitest'
import { detectPrimaryScript } from './scriptDetect.js'

describe('detectPrimaryScript', () => {
  it('detects Gujarati', () => {
    expect(detectPrimaryScript('ગુજરાત')).toBe('gujarati')
  })

  it('detects Devanagari', () => {
    expect(detectPrimaryScript('नमस्ते')).toBe('devanagari')
  })

  it('defaults to latin', () => {
    expect(detectPrimaryScript('Hello')).toBe('latin')
  })
})