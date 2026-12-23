import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Input } from '@/components/common/Input'
import { Select } from '@/components/common/Select'
import { Checkbox } from '@/components/common/Checkbox'
import { Button } from '@/components/common/Button'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { buildWifiQrPayload, WIFI_SECURITY } from '@/features/qr-tools/services/wifiQr'
import { useQrCodeImage } from '@/features/qr-tools/hooks/useQrCodeImage'
import { QrPreview } from '@/features/qr-tools/components/QrPreview'
import { QrDownloadActions } from '@/features/qr-tools/components/QrDownloadActions'

const tool = getToolBySlug('wifi-qr-generator')

export default function WifiQrPage() {
  const { t } = useTranslation(['qrTools', 'common'])
  const [ssid, setSsid] = useState('')
  const [password, setPassword] = useState('')
  const [security, setSecurity] = useState('WPA')
  const [hidden, setHidden] = useState(false)
  const { dataUrl, svg, errorKey, generating, generate, reset, setErrorKey } = useQrCodeImage()

  const handleGenerate = () => {
    const payload = buildWifiQrPayload({ ssid, password, security, hidden })
    if (!payload) {
      setErrorKey('emptyPayload')
      return
    }
    generate(payload)
  }

  return (
    <ToolLayout tool={tool}>
      <ImageToolError errorKey={errorKey} />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <Input label={t('ssid')} value={ssid} onChange={(e) => setSsid(e.target.value)} />
          <Select
            label={t('securityType')}
            value={security}
            onChange={(e) => setSecurity(e.target.value)}
            options={WIFI_SECURITY.map((s) => ({ value: s, label: s }))}
          />
          {security !== 'nopass' && (
            <Input label={t('password')} type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          )}
          <Checkbox label={t('hiddenNetwork')} checked={hidden} onChange={(e) => setHidden(e.target.checked)} />
          <Button type="button" onClick={handleGenerate} disabled={generating}>
            {generating ? t('generating') : t('generate')}
          </Button>
          <QrDownloadActions dataUrl={dataUrl} svg={svg} filename="wifi-qr.png" disabled={generating} />
          <Button type="button" variant="ghost" onClick={reset}>
            {t('common:reset')}
          </Button>
        </div>
        <QrPreview dataUrl={dataUrl} generating={generating} />
      </div>
    </ToolLayout>
  )
}