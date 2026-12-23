import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { PDF_MAX_MEGabytes } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Input } from '@/components/common/Input'
import { Select } from '@/components/common/Select'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { PdfUploader } from '@/features/pdf-tools/components/PdfUploader'
import { PdfToolActions } from '@/features/pdf-tools/components/PdfToolActions'
import { usePdfFile } from '@/features/pdf-tools/hooks/usePdfFile'
import { addTextWatermark } from '@/features/pdf-tools/services/watermarkPdf'
import { downloadPdfBytes, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { PdfReadingStatus } from '@/components/tools/PdfReadingStatus'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('pdf-watermark')

export default function PdfWatermarkPage() {
  const { t } = useTranslation(['pdfTools', 'progress'])
  const { pdf: notifyPdfDownload } = useDownloadToast()
  const { file, buffer, errorKey, loading, selectFile, reset, setErrorKey } = usePdfFile()
  const [text, setText] = useState('CONFIDENTIAL')
  const [fontSize, setFontSize] = useState(48)
  const [opacity, setOpacity] = useState(0.35)
  const [position, setPosition] = useState('center')
  const [rotation, setRotation] = useState(-30)
  const [processing, setProcessing] = useState(false)
  const [output, setOutput] = useState(null)

  const handleProcess = async () => {
    if (!buffer || !text.trim()) return
    setProcessing(true)
    try {
      setOutput(await addTextWatermark(buffer, { text: text.trim(), fontSize: Number(fontSize), opacity: Number(opacity), position, rotation: Number(rotation) }))
    } catch (err) {
      setErrorKey(pdfErrorKey(err))
    } finally {
      setProcessing(false)
    }
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: PDF_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      <PdfReadingStatus loading={loading} />
      {!file && <PdfUploader onFileSelect={selectFile} disabled={loading} />}
      {file && (
        <div className="space-y-4">
          <Input label={t('watermarkText')} value={text} onChange={(e) => setText(e.target.value)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label={t('fontSize')} type="number" min={8} value={fontSize} onChange={(e) => setFontSize(e.target.value)} />
            <Input label={t('opacity')} type="number" min={0.05} max={1} step={0.05} value={opacity} onChange={(e) => setOpacity(e.target.value)} />
            <Select
              label={t('position')}
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              options={[
                { value: 'center', label: t('posCenter') },
                { value: 'top-left', label: t('posTopLeft') },
                { value: 'top-right', label: t('posTopRight') },
                { value: 'bottom-left', label: t('posBottomLeft') },
                { value: 'bottom-right', label: t('posBottomRight') },
              ]}
            />
            <Input label={t('rotation')} type="number" value={rotation} onChange={(e) => setRotation(e.target.value)} />
          </div>
          <PdfToolActions
            onProcess={handleProcess}
            onDownload={() => {
              if (output) {
                downloadPdfBytes(output, t('pdfTools:watermarkedFilename'))
                notifyPdfDownload()
              }
            }}
            onReset={() => { reset(); setOutput(null) }}
            processing={processing}
            processingLabel={t('progress:applyingWatermark')}
            statusLabel={t('progress:applyingWatermark')}
            canProcess={Boolean(text.trim())}
            canDownload={Boolean(output)}
          />
        </div>
      )}
    </ToolLayout>
  )
}