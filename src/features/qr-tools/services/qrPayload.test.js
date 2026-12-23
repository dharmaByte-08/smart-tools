import { describe, expect, it } from 'vitest'
import { buildQrPayload } from './qrPayload.js'

describe('buildQrPayload', () => {
  it('adds https to bare URLs', () => {
    expect(buildQrPayload('url', { content: 'example.com' })).toBe('https://example.com')
  })

  it('preserves full URLs', () => {
    expect(buildQrPayload('url', { content: 'https://example.com' })).toBe('https://example.com')
  })

  it('builds tel payload', () => {
    expect(buildQrPayload('phone', { content: '+1 555 0100' })).toBe('tel:+15550100')
  })
})