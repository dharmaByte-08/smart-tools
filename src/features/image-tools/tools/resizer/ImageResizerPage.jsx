import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { RASTER_IMAGE_MIMES } from '@/constants/mime'
import { IMAGE_MAX_MEGabytes } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { DragDropUploader } from '@/components/tools/DragDropUploader'
import { Input } from '@/components/common/Input'
import { Checkbox } from '@/components/common/Checkbox'
import { useImageSource } from '@/features/image-tools/hooks/useImageSource'
import { useOutputPreview } from '@/features/image-tools/hooks/useOutputPreview'
import { resizeImageFile } from '@/features/image-tools/services/resizeImage'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { ImageToolActions } from '@/features/image-tools/components/ImageToolActions'
import { BeforeAfterPreview } from '@/features/image-tools/components/BeforeAfterPreview'
import { ResultSummary } from '@/features/image-tools/components/ResultSummary'
import { downloadBlob, outputName } from '@/features/image-tools/utils/imageHelpers'
import { useDownloadToast } from '@/hooks/useDownloadToast'
import { MIME_EXTENSION } from '@/constants/mime'

const tool = getToolBySlug('image-resizer')
const ACCEPT = 'image/jpeg,image/png,image/webp'

export default function ImageResizerPage() {
  const { t } = useTranslation('imageTools')
  const { image: notifyImageDownload } = useDownloadToast()
  const { file, previewUrl, meta, errorKey, selectFile, reset, setErrorKey } = useImageSource({
    allowedMimes: RASTER_IMAGE_MIMES,
  })
  const { output, outputUrl, assign, clear } = useOutputPreview()
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [percent, setPercent] = useState('100')
  const [usePercent, setUsePercent] = useState(false)
  const [lockAspect, setLockAspect] = useState(true)
  const [processing, setProcessing] = useState(false)

  const baseWidth = meta?.width ?? 0
  const baseHeight = meta?.height ?? 0
  const widthValue = width || (meta ? String(meta.width) : '')
  const heightValue = height || (meta ? String(meta.height) : '')

  const onWidthChange = (value) => {
    setWidth(value)
    if (!lockAspect || !meta || usePercent) return
    const w = Number(value)
    if (!w || !meta.width) return
    setHeight(String(Math.round((w / meta.width) * meta.height)))
  }

  const onHeightChange = (value) => {
    setHeight(value)
    if (!lockAspect || !meta || usePercent) return
    const h = Number(value)
    if (!h || !meta.height) return
    setWidth(String(Math.round((h / meta.height) * meta.width)))
  }

  const handleProcess = async () => {
    if (!file || !meta) return
    setProcessing(true)
    setErrorKey(null)
    clear()
    try {
      let w = Number(width || baseWidth)
      let h = Number(height || baseHeight)
      if (usePercent) {
        const p = Number(percent) / 100
        if (!p || p <= 0) throw new Error('invalid')
        w = Math.round(meta.width * p)
        h = Math.round(meta.height * p)
      }
      if (!w || !h || w < 1 || h < 1 || w > 12000 || h > 12000) {
        setErrorKey('processingFailed')
        return
      }
      const result = await resizeImageFile(file, { width: w, height: h })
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
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: IMAGE_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      {!file && <DragDropUploader accept={ACCEPT} onFileSelect={selectFile} disabled={processing} />}
      {file && (
        <div className="space-y-6">
          <Checkbox label={t('usePercent')} checked={usePercent} onChange={(e) => setUsePercent(e.target.checked)} />
          {usePercent ? (
            <Input
              label={t('percentScale')}
              type="number"
              min={1}
              max={500}
              value={percent}
              onChange={(e) => setPercent(e.target.value)}
            />
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label={t('width')} type="number" min={1} value={widthValue} onChange={(e) => onWidthChange(e.target.value)} />
                <Input label={t('height')} type="number" min={1} value={heightValue} onChange={(e) => onHeightChange(e.target.value)} />
              </div>
              <Checkbox label={t('lockAspect')} checked={lockAspect} onChange={(e) => setLockAspect(e.target.checked)} />
            </>
          )}
          <BeforeAfterPreview
            beforeLabel={t('original')}
            afterLabel={t('result')}
            beforeSrc={previewUrl}
            afterSrc={outputUrl}
            beforeMeta={meta ? t('dimensions', meta) : null}
            afterMeta={
              output && meta
                ? t('dimensions', {
                    width: Math.round(
                      Number(usePercent ? meta.width * (Number(percent) / 100) : width || meta.width)
                    ),
                    height: Math.round(
                      Number(usePercent ? meta.height * (Number(percent) / 100) : height || meta.height)
                    ),
                  })
                : null
            }
          />
          <ResultSummary originalBytes={file.size} outputBytes={output?.size} />
          <ImageToolActions
            onProcess={handleProcess}
            onDownload={handleDownload}
            onReset={handleReset}
            processing={processing}
            canProcess={Boolean(file)}
            canDownload={Boolean(output)}
          />
        </div>
      )}
    </ToolLayout>
  )
}