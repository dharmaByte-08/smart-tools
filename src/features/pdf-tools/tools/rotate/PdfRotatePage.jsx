import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { PDF_MAX_MEGabytes, PDF_MAX_PAGES_THUMBNAILS } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Button } from '@/components/common/Button'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { PdfUploader } from '@/features/pdf-tools/components/PdfUploader'
import { PageThumbnailGrid } from '@/features/pdf-tools/components/PageThumbnailGrid'
import { PdfToolActions } from '@/features/pdf-tools/components/PdfToolActions'
import { usePdfFile } from '@/features/pdf-tools/hooks/usePdfFile'
import { usePdfThumbnails } from '@/features/pdf-tools/hooks/usePdfThumbnails'
import { rotatePdfPages } from '@/features/pdf-tools/services/rotatePdf'
import { downloadPdfBytes, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { PdfReadingStatus } from '@/components/tools/PdfReadingStatus'
import { usePreviewLoadingLabel } from '@/hooks/usePreviewLoadingLabel'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('pdf-rotate')

export default function PdfRotatePage() {
  const { t } = useTranslation(['pdfTools', 'progress'])
  const { pdf: notifyPdfDownload } = useDownloadToast()
  const { file, buffer, pageCount, errorKey, loading, selectFile, reset, setErrorKey } = usePdfFile()
  const { thumbnails, loading: thumbLoading, previewProgress, truncated, load, reset: resetThumbs, errorKey: thumbError } =
    usePdfThumbnails()
  const previewLabel = usePreviewLoadingLabel(thumbLoading, previewProgress)
  const [selected, setSelected] = useState(new Set())
  const [processing, setProcessing] = useState(false)
  const [output, setOutput] = useState(null)

  useEffect(() => {
    if (buffer) load(buffer)
    else resetThumbs()
  }, [buffer, load, resetThumbs])

  const toggle = (idx) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx)
      else next.add(idx)
      return next
    })
  }

  const rotate = async (deg) => {
    if (!buffer || !selected.size) return
    setProcessing(true)
    try {
      setOutput(await rotatePdfPages(buffer, [...selected], deg))
    } catch (err) {
      setErrorKey(pdfErrorKey(err))
    } finally {
      setProcessing(false)
    }
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: PDF_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey || thumbError} />
      <PdfReadingStatus loading={loading} />
      {!file && <PdfUploader onFileSelect={selectFile} disabled={loading} />}
      {file && (
        <div className="space-y-4">
          <p className="text-sm">{t('selectPages')}</p>
          {truncated && <p className="text-xs text-amber-600">{t('thumbsTruncated', { max: PDF_MAX_PAGES_THUMBNAILS })}</p>}
          <PageThumbnailGrid
            thumbnails={thumbnails}
            loading={thumbLoading}
            loadingLabel={previewLabel}
            selected={selected}
            onToggle={toggle}
            pageLabel={(i) => t('pdfTools:pageNumber', { n: i + 1 })}
          />
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" disabled={!selected.size || processing} onClick={() => rotate(90)}>{t('rotate90')}</Button>
            <Button type="button" variant="secondary" disabled={!selected.size || processing} onClick={() => rotate(180)}>{t('rotate180')}</Button>
            <Button type="button" variant="ghost" onClick={() => setSelected(new Set(Array.from({ length: pageCount }, (_, i) => i)))}>{t('selectAll')}</Button>
          </div>
          <PdfToolActions
            showProcess={false}
            onProcess={() => {}}
            onDownload={() => {
              if (output) {
                downloadPdfBytes(output, `rotated-${file.name}`)
                notifyPdfDownload()
              }
            }}
            onReset={() => { reset(); resetThumbs(); setSelected(new Set()); setOutput(null) }}
            processing={processing}
            processingLabel={t('progress:rotatingPages')}
            statusLabel={t('progress:rotatingPages')}
            canDownload={Boolean(output)}
          />
        </div>
      )}
    </ToolLayout>
  )
}