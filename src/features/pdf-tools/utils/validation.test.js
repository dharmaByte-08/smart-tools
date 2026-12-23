import { describe, expect, it } from 'vitest'
import { validatePdfFile } from './validation.js'

function mockFile(overrides) {
  return { name: 'doc.pdf', type: 'application/pdf', size: 1024, ...overrides }
}

describe('validatePdfFile', () => {
  it('accepts valid PDF', () => {
    expect(validatePdfFile(mockFile({}))).toEqual({ ok: true })
  })

  it('rejects empty file', () => {
    expect(validatePdfFile(null)).toEqual({ ok: false, errorKey: 'emptyFile' })
    expect(validatePdfFile(mockFile({ size: 0 }))).toEqual({ ok: false, errorKey: 'emptyFile' })
  })

  it('rejects oversize file', () => {
    const result = validatePdfFile(mockFile({ size: 999_999_999 }), { maxBytes: 1000 })
    expect(result).toEqual({ ok: false, errorKey: 'fileTooLarge' })
  })

  it('rejects non-PDF by type and extension', () => {
    expect(validatePdfFile(mockFile({ type: 'image/png', name: 'x.png' }))).toEqual({
      ok: false,
      errorKey: 'unsupportedFormat',
    })
  })
})