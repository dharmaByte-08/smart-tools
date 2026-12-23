import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Cropper from 'react-easy-crop'
import { getToolBySlug } from '@/config/tools'
import { RASTER_IMAGE_MIMES, IMAGE_MIME, MIME_EXTENSION } from '@/constants/mime'
import { IMAGE_MAX_MEGabytes } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { DragDropUploader } from '@/components/tools/DragDropUploader'
import { Select } from '@/components/common/Select'
import { useImageSource } from '@/features/image-tools/hooks/useImageSource'
import { useOutputPreview } from '@/features/image-tools/hooks/useOutputPreview'
import { getCroppedCanvas } from '@/features/image-tools/utils/cropImage'
import { canvasToBlob, downloadBlob, outputName } from '@/features/image-tools/utils/imageHelpers'
import { useDownloadToast } from '@/hooks/useDownloadToast'
import { RangeControl } from '@/components/common/RangeControl'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { ImageToolActions } from '@/features/image-tools/components/ImageToolActions'
import { BeforeAfterPreview } from '@/features/image-tools/components/BeforeAfterPreview'
import { formatBytes } from '@/features/image-tools/utils/formatBytes'
const tool = getToolBySlug('image-cropper')
const ACCEPT = 'image/jpeg,image/png,image/webp'

const ASPECT_OPTIONS = [
  { value: 'free', labelKey: 'aspectFree' },
  { value: '1', labelKey: 'aspect1_1' },
  { value: '1.333', labelKey: 'aspect4_3' },
  { value: '1.777', labelKey: 'aspect16_9' },
]

export default function ImageCropperPage() {
  const { t } = useTranslation(['imageTools', 'a11y'])
  const { image: notifyImageDownload } = useDownloadToast()
  const { file, previewUrl, meta, errorKey, selectFile, reset, setErrorKey } = useImageSource({
    allowedMimes: RASTER_IMAGE_MIMES,
  })
  const { output, outputUrl, assign, clear } = useOutputPreview()
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [aspectKey, setAspectKey] = useState('free')
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [processing, setProcessing] = useState(false)

  const aspect = aspectKey === 'free' ? undefined : Number(aspectKey)

  const onCropComplete = useCallback((_area, pixels) => {
    setCroppedAreaPixels(pixels)
  }, [])

  const handleProcess = async () => {
    if (!file || !previewUrl || !croppedAreaPixels) return
    setProcessing(true)
    setErrorKey(null)
    clear()
    try {
      const canvas = await getCroppedCanvas(previewUrl, croppedAreaPixels)
      const mime = file.type || IMAGE_MIME.png
      const blob = await canvasToBlob(canvas, mime, mime === IMAGE_MIME.jpeg ? 0.92 : undefined)
      assign(new File([blob], file.name, { type: mime }))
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
    setCrop({ x: 0, y: 0 })
    setZoom(1)
    setAspectKey('free')
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: IMAGE_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      {!file && <DragDropUploader accept={ACCEPT} onFileSelect={selectFile} disabled={processing} />}
      {file && previewUrl && (
        <div className="space-y-6">
          <Select
            label={t('cropArea')}
            value={aspectKey}
            onChange={(e) => setAspectKey(e.target.value)}
            options={ASPECT_OPTIONS.map((o) => ({ value: o.value, label: t(o.labelKey) }))}
          />
          <div className="relative h-72 overflow-hidden rounded-lg bg-slate-900 sm:h-96">
            <Cropper
              image={previewUrl}
              crop={crop}
              zoom={zoom}
              aspect={aspect}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </div>
          <RangeControl
            label={t('imageTools:zoom')}
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            valueText={t('a11y:zoomValue', { value: zoom.toFixed(2) })}
            disabled={processing}
          />
          <BeforeAfterPreview
            beforeLabel={t('original')}
            afterLabel={t('result')}
            beforeSrc={previewUrl}
            afterSrc={outputUrl}
            beforeMeta={meta ? `${t('dimensions', meta)} · ${formatBytes(file.size)}` : null}
          />
          <ImageToolActions
            onProcess={handleProcess}
            onDownload={handleDownload}
            onReset={handleReset}
            processing={processing}
            canProcess={Boolean(croppedAreaPixels)}
            canDownload={Boolean(output)}
          />
        </div>
      )}
    </ToolLayout>
  )
}