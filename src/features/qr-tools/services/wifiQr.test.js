import { describe, expect, it } from 'vitest'
import { buildWifiQrPayload } from './wifiQr.js'

describe('buildWifiQrPayload', () => {
  it('returns empty without SSID', () => {
    expect(buildWifiQrPayload({ ssid: '  ' })).toBe('')
  })

  it('builds WPA payload', () => {
    const payload = buildWifiQrPayload({ ssid: 'Cafe', password: 'secret', security: 'WPA' })
    expect(payload).toContain('WIFI:T:WPA')
    expect(payload).toContain('S:Cafe')
    expect(payload).toMatch(/;;$/)
  })
})