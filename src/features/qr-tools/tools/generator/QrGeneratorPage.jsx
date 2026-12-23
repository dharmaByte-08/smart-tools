import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Input } from '@/components/common/Input'
import { Select } from '@/components/common/Select'
import { Button } from '@/components/common/Button'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { buildQrPayload, QR_TYPES } from '@/features/qr-tools/services/qrPayload'
import { useQrCodeImage } from '@/features/qr-tools/hooks/useQrCodeImage'
import { QrPreview } from '@/features/qr-tools/components/QrPreview'
import { QrDownloadActions } from '@/features/qr-tools/components/QrDownloadActions'

const tool = getToolBySlug('qr-code-generator')

const typeLabels = {
  url: 'typeUrl',
  text: 'typeText',
  email: 'typeEmail',
  phone: 'typePhone',
  custom: 'typeCustom',
}

export default function QrGeneratorPage() {
  const { t } = useTranslation(['qrTools', 'common'])
  const [type, setType] = useState('url')
  const [content, setContent] = useState('')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const { dataUrl, svg, errorKey, generating, generate, reset, setErrorKey } = useQrCodeImage()

  const handleGenerate = () => {
    const payload = buildQrPayload(type, { content, subject, body })
    if (!payload) {
      setErrorKey('emptyPayload')
      return
    }
    generate(payload)
  }

  const placeholders = {
    url: t('urlPlaceholder'),
    text: t('textPlaceholder'),
    email: t('emailPlaceholder'),
    phone: t('phonePlaceholder'),
    custom: t('textPlaceholder'),
  }

  return (
    <ToolLayout tool={tool}>
      <ImageToolError errorKey={errorKey} />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <Select
            label={t('contentType')}
            value={type}
            onChange={(e) => { setType(e.target.value); reset() }}
            options={QR_TYPES.map((id) => ({ value: id, label: t(typeLabels[id]) }))}
          />
          <Input
            label={t('content')}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={placeholders[type]}
          />
          {type === 'email' && (
            <>
              <Input label={t('emailSubject')} value={subject} onChange={(e) => setSubject(e.target.value)} />
              <Input label={t('emailBody')} value={body} onChange={(e) => setBody(e.target.value)} />
            </>
          )}
          <Button type="button" onClick={handleGenerate} disabled={generating}>
            {generating ? t('generating') : t('generate')}
          </Button>
          <QrDownloadActions dataUrl={dataUrl} svg={svg} disabled={generating} />
          <Button type="button" variant="ghost" onClick={reset}>
            {t('common:reset')}
          </Button>
        </div>
        <QrPreview dataUrl={dataUrl} generating={generating} />
      </div>
    </ToolLayout>
  )
}