import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { IMAGE_MAX_MEGabytes } from '@/constants/fileLimits'
import { RASTER_IMAGE_MIMES } from '@/constants/mime'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Input } from '@/components/common/Input'
import { Select } from '@/components/common/Select'
import { Checkbox } from '@/components/common/Checkbox'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { DragDropUploader } from '@/components/tools/DragDropUploader'
import { MultiPdfFileList } from '@/features/pdf-tools/components/MultiPdfFileList'
import { PdfToolActions } from '@/features/pdf-tools/components/PdfToolActions'
import { imagesToPdf } from '@/features/pdf-tools/services/imagesToPdf'
import { downloadPdfBytes, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { validateImageFilesForPdf } from '@/features/pdf-tools/utils/validation'
import { IMAGE_MAX_BYTES } from '@/constants/fileLimits'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('jpg-to-pdf')
const ACCEPT = 'image/jpeg,image/png,image/webp'

export default function JpgToPdfPage() {
  const { t } = useTranslation(['pdfTools', 'progress'])
  const { pdf: notifyPdfDownload } = useDownloadToast()
  const [images, setImages] = useState([])
  const [errorKey, setErrorKey] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [output, setOutput] = useState(null)
  const [pageSize, setPageSize] = useState('a4')
  const [portrait, setPortrait] = useState(true)
  const [margin, setMargin] = useState(36)

  const addImages = (file) => {
    const v = validateImageFilesForPdf([file], { allowedMimes: RASTER_IMAGE_MIMES, maxBytes: IMAGE_MAX_BYTES })
    if (!v.ok) { setErrorKey(v.errorKey); return }
    setImages((prev) => [...prev, file])
    setOutput(null)
    setErrorKey(null)
  }

  const handleProcess = async () => {
    if (!images.length) return
    setProcessing(true)
    try {
      setOutput(await imagesToPdf(images, { pageSize, portrait, margin: Number(margin) || 36 }))
    } catch (err) {
      setErrorKey(pdfErrorKey(err))
    } finally {
      setProcessing(false)
    }
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: IMAGE_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      <DragDropUploader accept={ACCEPT} onFileSelect={addImages} disabled={processing} label={t('addImages')} />
      <MultiPdfFileList
        files={images}
        onRemove={(i) => setImages((prev) => prev.filter((_, idx) => idx !== i))}
        onMoveUp={(i) => {
          if (i === 0) return
          setImages((prev) => {
            const c = [...prev]; [c[i - 1], c[i]] = [c[i], c[i - 1]]; return c
          })
        }}
        onMoveDown={(i) => {
          setImages((prev) => {
            if (i >= prev.length - 1) return prev
            const c = [...prev]; [c[i], c[i + 1]] = [c[i + 1], c[i]]; return c
          })
        }}
      />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Select
          label={t('pageSize')}
          value={pageSize}
          onChange={(e) => setPageSize(e.target.value)}
          options={[
            { value: 'a4', label: 'A4' },
            { value: 'letter', label: 'Letter' },
          ]}
        />
        <Checkbox label={t('portrait')} checked={portrait} onChange={(e) => setPortrait(e.target.checked)} />
        <Input label={t('margin')} type="number" min={0} value={margin} onChange={(e) => setMargin(e.target.value)} />
      </div>
      <div className="mt-6">
        <PdfToolActions
          onProcess={handleProcess}
          onDownload={() => {
            if (output) {
              downloadPdfBytes(output, 'images.pdf')
              notifyPdfDownload()
            }
          }}
          onReset={() => { setImages([]); setOutput(null); setErrorKey(null) }}
          processing={processing}
          processingLabel={t('progress:addingImages')}
          statusLabel={t('progress:buildingPdf')}
          canProcess={images.length > 0}
          canDownload={Boolean(output)}
        />
      </div>
    </ToolLayout>
  )
}