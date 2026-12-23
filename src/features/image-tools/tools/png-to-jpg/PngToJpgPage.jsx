import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { IMAGE_MIME } from '@/constants/mime'
import { IMAGE_MAX_MEGabytes } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { DragDropUploader } from '@/components/tools/DragDropUploader'
import { Input } from '@/components/common/Input'
import { useImageSource } from '@/features/image-tools/hooks/useImageSource'
import { useOutputPreview } from '@/features/image-tools/hooks/useOutputPreview'
import { convertToJpeg } from '@/features/image-tools/services/convertImage'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { ImageToolActions } from '@/features/image-tools/components/ImageToolActions'
import { BeforeAfterPreview } from '@/features/image-tools/components/BeforeAfterPreview'
import { ResultSummary } from '@/features/image-tools/components/ResultSummary'
import { formatBytes } from '@/features/image-tools/utils/formatBytes'
import { downloadBlob, outputName } from '@/features/image-tools/utils/imageHelpers'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('png-to-jpg')
const ACCEPT = 'image/png'

export default function PngToJpgPage() {
  const { t } = useTranslation('imageTools')
  const { image: notifyImageDownload } = useDownloadToast()
  const { file, previewUrl, meta, errorKey, selectFile, reset, setErrorKey } = useImageSource({
    allowedMimes: [IMAGE_MIME.png],
  })
  const { output, outputUrl, assign, clear } = useOutputPreview()
  const [bg, setBg] = useState('#ffffff')
  const [processing, setProcessing] = useState(false)

  const handleProcess = async () => {
    if (!file) return
    setProcessing(true)
    setErrorKey(null)
    clear()
    try {
      assign(await convertToJpeg(file, bg))
    } catch {
      setErrorKey('processingFailed')
    } finally {
      setProcessing(false)
    }
  }

  const handleDownload = () => {
    if (!output || !file) return
    downloadBlob(output, outputName(file.name, 'jpg'))
    notifyImageDownload()
  }

  const handleReset = () => {
    reset()
    clear()
    setBg('#ffffff')
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: IMAGE_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      {!file && <DragDropUploader accept={ACCEPT} onFileSelect={selectFile} disabled={processing} />}
      {file && (
        <div className="space-y-6">
          <Input
            label={t('backgroundColor')}
            type="color"
            value={bg}
            onChange={(e) => setBg(e.target.value)}
          />
          <BeforeAfterPreview
            beforeLabel={t('original')}
            afterLabel={t('result')}
            beforeSrc={previewUrl}
            afterSrc={outputUrl}
            beforeMeta={meta ? `${t('dimensions', meta)} · ${formatBytes(file.size)}` : formatBytes(file.size)}
            afterMeta={output ? formatBytes(output.size) : null}
          />
          <ResultSummary originalBytes={file.size} outputBytes={output?.size} />
          <ImageToolActions
            onProcess={handleProcess}
            onDownload={handleDownload}
            onReset={handleReset}
            processing={processing}
            canProcess
            canDownload={Boolean(output)}
          />
        </div>
      )}
    </ToolLayout>
  )
}