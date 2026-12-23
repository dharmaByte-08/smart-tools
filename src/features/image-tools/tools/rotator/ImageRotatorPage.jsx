import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FlipHorizontal, FlipVertical, RotateCcw, RotateCw } from 'lucide-react'
import { getToolBySlug } from '@/config/tools'
import { RASTER_IMAGE_MIMES, MIME_EXTENSION } from '@/constants/mime'
import { IMAGE_MAX_MEGabytes } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { DragDropUploader } from '@/components/tools/DragDropUploader'
import { Button } from '@/components/common/Button'
import { useImageSource } from '@/features/image-tools/hooks/useImageSource'
import { useOutputPreview } from '@/features/image-tools/hooks/useOutputPreview'
import { transformImage } from '@/features/image-tools/services/transformImage'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { ImageToolActions } from '@/features/image-tools/components/ImageToolActions'
import { BeforeAfterPreview } from '@/features/image-tools/components/BeforeAfterPreview'
import { formatBytes } from '@/features/image-tools/utils/formatBytes'
import { downloadBlob, outputName } from '@/features/image-tools/utils/imageHelpers'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('image-rotator')
const ACCEPT = 'image/jpeg,image/png,image/webp'

export default function ImageRotatorPage() {
  const { t } = useTranslation('imageTools')
  const { image: notifyImageDownload } = useDownloadToast()
  const { file, previewUrl, meta, errorKey, selectFile, reset, setErrorKey } = useImageSource({
    allowedMimes: RASTER_IMAGE_MIMES,
  })
  const { output, outputUrl, assign, clear } = useOutputPreview()
  const [rotation, setRotation] = useState(0)
  const [flipH, setFlipH] = useState(false)
  const [flipV, setFlipV] = useState(false)
  const [processing, setProcessing] = useState(false)

  const handleProcess = async () => {
    if (!file) return
    setProcessing(true)
    setErrorKey(null)
    clear()
    try {
      const result = await transformImage(file, { rotation, flipH, flipV })
      assign(result)
    } catch {
      setErrorKey('processingFailed')
    } finally {
      setProcessing(false)
    }
  }

  const handleDownload = () => {
    if (!output || !file) return
    const ext = MIME_EXTENSION[output.type] || 'png'
    downloadBlob(output, outputName(file.name, ext))
    notifyImageDownload()
  }

  const handleReset = () => {
    reset()
    clear()
    setRotation(0)
    setFlipH(false)
    setFlipV(false)
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: IMAGE_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      {!file && <DragDropUploader accept={ACCEPT} onFileSelect={selectFile} disabled={processing} />}
      {file && previewUrl && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setRotation((r) => r - 90)}>
              <RotateCcw className="size-4" /> {t('rotateLeft')}
            </Button>
            <Button type="button" variant="secondary" size="sm" onClick={() => setRotation((r) => r + 90)}>
              <RotateCw className="size-4" /> {t('rotateRight')}
            </Button>
            <Button type="button" variant="secondary" size="sm" onClick={() => setFlipH((v) => !v)}>
              <FlipHorizontal className="size-4" /> {t('flipH')}
            </Button>
            <Button type="button" variant="secondary" size="sm" onClick={() => setFlipV((v) => !v)}>
              <FlipVertical className="size-4" /> {t('flipV')}
            </Button>
          </div>
          <div className="flex min-h-48 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-950">
            <img
              src={previewUrl}
              alt=""
              className="max-h-72 max-w-full object-contain transition"
              style={{
                transform: `rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`,
              }}
            />
          </div>
          <p className="text-xs text-slate-500">{t('preview')}</p>
          <BeforeAfterPreview
            beforeLabel={t('original')}
            afterLabel={t('result')}
            beforeSrc={previewUrl}
            afterSrc={outputUrl}
            beforeMeta={meta ? `${t('dimensions', meta)} · ${formatBytes(file.size)}` : formatBytes(file.size)}
          />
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