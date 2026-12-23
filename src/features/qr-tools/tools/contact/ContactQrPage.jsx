import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Input } from '@/components/common/Input'
import { Button } from '@/components/common/Button'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { buildVCardPayload } from '@/features/qr-tools/services/vcardQr'
import { useQrCodeImage } from '@/features/qr-tools/hooks/useQrCodeImage'
import { QrPreview } from '@/features/qr-tools/components/QrPreview'
import { QrDownloadActions } from '@/features/qr-tools/components/QrDownloadActions'

const tool = getToolBySlug('contact-qr-generator')

export default function ContactQrPage() {
  const { t } = useTranslation(['qrTools', 'common'])
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', website: '', address: '' })
  const { dataUrl, svg, errorKey, generating, generate, reset, setErrorKey } = useQrCodeImage()

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleGenerate = () => {
    const payload = buildVCardPayload(form)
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
          <Input label={t('contactName')} value={form.name} onChange={(e) => update('name', e.target.value)} />
          <Input label={t('contactPhone')} value={form.phone} onChange={(e) => update('phone', e.target.value)} />
          <Input label={t('contactEmail')} value={form.email} onChange={(e) => update('email', e.target.value)} />
          <Input label={t('contactCompany')} value={form.company} onChange={(e) => update('company', e.target.value)} />
          <Input label={t('contactWebsite')} value={form.website} onChange={(e) => update('website', e.target.value)} />
          <Input label={t('contactAddress')} value={form.address} onChange={(e) => update('address', e.target.value)} />
          <Button type="button" onClick={handleGenerate} disabled={generating}>
            {generating ? t('generating') : t('generate')}
          </Button>
          <QrDownloadActions dataUrl={dataUrl} svg={svg} filename="contact-qr.png" disabled={generating} />
          <Button type="button" variant="ghost" onClick={reset}>
            {t('common:reset')}
          </Button>
        </div>
        <QrPreview dataUrl={dataUrl} generating={generating} />
      </div>
    </ToolLayout>
  )
}