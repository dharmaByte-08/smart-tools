import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { RASTER_IMAGE_MIMES } from '@/constants/mime'
import { IMAGE_MAX_MEGabytes } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { DragDropUploader } from '@/components/tools/DragDropUploader'
import { Input } from '@/components/common/Input'
import { useImageSource } from '@/features/image-tools/hooks/useImageSource'
import { useOutputPreview } from '@/features/image-tools/hooks/useOutputPreview'
import { compressImageFile, compressToTargetKb } from '@/features/image-tools/services/compressImage'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { ImageToolActions } from '@/features/image-tools/components/ImageToolActions'
import { BeforeAfterPreview } from '@/features/image-tools/components/BeforeAfterPreview'
import { ResultSummary } from '@/features/image-tools/components/ResultSummary'
import { formatBytes } from '@/features/image-tools/utils/formatBytes'
import { downloadBlob, outputName } from '@/features/image-tools/utils/imageHelpers'
import { useDownloadToast } from '@/hooks/useDownloadToast'
import { RangeControl } from '@/components/common/RangeControl'

const tool = getToolBySlug('image-compressor')
const ACCEPT = 'image/jpeg,image/png,image/webp'

export default function ImageCompressorPage() {
  const { t } = useTranslation(['imageTools', 'errors', 'progress', 'a11y'])
  const { image: notifyImageDownload } = useDownloadToast()
  const { file, previewUrl, meta, errorKey, selectFile, reset, setErrorKey } = useImageSource({
    allowedMimes: RASTER_IMAGE_MIMES,
  })
  const { output, outputUrl, assign, clear } = useOutputPreview()
  const [quality, setQuality] = useState(80)
  const [targetKb, setTargetKb] = useState('')
  const [processing, setProcessing] = useState(false)

  const handleProcess = async () => {
    if (!file) return
    setProcessing(true)
    setErrorKey(null)
    clear()
    try {
      let result
      const kb = Number(targetKb)
      if (targetKb && Number.isFinite(kb) && kb > 0) {
        result = await compressToTargetKb(file, kb)
      } else {
        result = await compressImageFile(file, { initialQuality: quality / 100 })
      }
      assign(result)
    } catch {
      setErrorKey('processingFailed')
    } finally {
      setProcessing(false)
    }
  }

  const handleDownload = () => {
    if (!output) return
    const ext = output.type.includes('png') ? 'png' : output.type.includes('webp') ? 'webp' : 'jpg'
    downloadBlob(output, outputName(file.name, ext))
    notifyImageDownload()
  }

  const handleReset = () => {
    reset()
    clear()
    setTargetKb('')
    setQuality(80)
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('imageTools:maxSizeNote', { max: IMAGE_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      {!file && <DragDropUploader accept={ACCEPT} onFileSelect={selectFile} disabled={processing} />}
      {file && (
        <div className="space-y-6">
          <RangeControl
            label={t('imageTools:qualityWithPercent', { percent: quality })}
            min={10}
            max={100}
            step={1}
            value={quality}
            disabled={Boolean(targetKb) || processing}
            onChange={(e) => setQuality(Number(e.target.value))}
            valueText={t('a11y:qualityValue', { percent: quality })}
          />
          <p className="text-muted text-xs">{t('imageTools:qualityHint')}</p>
          <Input
            label={t('imageTools:targetSize')}
            type="number"
            min={1}
            placeholder="200"
            value={targetKb}
            onChange={(e) => setTargetKb(e.target.value)}
            disabled={processing}
          />
          <p className="text-muted text-xs">{t('imageTools:targetSizeHint')}</p>
          <BeforeAfterPreview
            beforeLabel={t('imageTools:original')}
            afterLabel={t('imageTools:result')}
            beforeSrc={previewUrl}
            afterSrc={outputUrl}
            beforeMeta={
              meta
                ? `${t('imageTools:dimensions', meta)} · ${formatBytes(file.size)}`
                : formatBytes(file.size)
            }
            afterMeta={output ? formatBytes(output.size) : null}
          />
          <ResultSummary originalBytes={file.size} outputBytes={output?.size} />
          <ImageToolActions
            onProcess={handleProcess}
            onDownload={handleDownload}
            onReset={handleReset}
            processing={processing}
            processingLabel={t('progress:compressingImage')}
            canProcess={Boolean(file)}
            canDownload={Boolean(output)}
          />
        </div>
      )}
    </ToolLayout>
  )
}