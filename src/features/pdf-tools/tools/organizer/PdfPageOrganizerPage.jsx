import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { PDF_MAX_MEGabytes, PDF_MAX_PAGES_THUMBNAILS } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { PdfUploader } from '@/features/pdf-tools/components/PdfUploader'
import { PageThumbnailGrid } from '@/features/pdf-tools/components/PageThumbnailGrid'
import { PdfToolActions } from '@/features/pdf-tools/components/PdfToolActions'
import { usePdfFile } from '@/features/pdf-tools/hooks/usePdfFile'
import { usePdfThumbnails } from '@/features/pdf-tools/hooks/usePdfThumbnails'
import { reorderPdfPages } from '@/features/pdf-tools/services/reorderPdf'
import { downloadPdfBytes, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { PdfReadingStatus } from '@/components/tools/PdfReadingStatus'
import { usePreviewLoadingLabel } from '@/hooks/usePreviewLoadingLabel'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('pdf-page-organizer')

export default function PdfPageOrganizerPage() {
  const { t } = useTranslation(['pdfTools', 'progress'])
  const { pdf: notifyPdfDownload } = useDownloadToast()
  const { file, buffer, pageCount, errorKey, loading, selectFile, reset, setErrorKey } = usePdfFile()
  const { thumbnails, loading: thumbLoading, previewProgress, truncated, load, reset: resetThumbs, errorKey: thumbError } =
    usePdfThumbnails()
  const previewLabel = usePreviewLoadingLabel(thumbLoading, previewProgress)
  const [order, setOrder] = useState([])
  const [processing, setProcessing] = useState(false)
  const [output, setOutput] = useState(null)

  useEffect(() => {
    if (buffer) load(buffer)
    else resetThumbs()
  }, [buffer, load, resetThumbs])

  const defaultOrder = pageCount ? Array.from({ length: pageCount }, (_, i) => i) : []
  const effectiveOrder = order.length === pageCount ? order : defaultOrder

  const move = (pos, dir) => {
    setOrder((prev) => {
      const base = prev.length === pageCount ? prev : defaultOrder
      const next = [...base]
      const j = pos + dir
      if (j < 0 || j >= next.length) return base
      ;[next[pos], next[j]] = [next[j], next[pos]]
      return next
    })
  }

  const handleProcess = async () => {
    if (!buffer || !effectiveOrder.length) return
    setProcessing(true)
    try {
      setOutput(await reorderPdfPages(buffer, effectiveOrder))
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
          {truncated && <p className="text-xs text-amber-600">{t('thumbsTruncated', { max: PDF_MAX_PAGES_THUMBNAILS })}</p>}
          <PageThumbnailGrid
            thumbnails={thumbnails}
            loading={thumbLoading}
            loadingLabel={previewLabel}
            order={effectiveOrder}
            reorderMode
            onMoveUp={(pos) => move(pos, -1)}
            onMoveDown={(pos) => move(pos, 1)}
            pageLabel={(i) => t('pageNumber', { n: i + 1 })}
          />
          <PdfToolActions
            onProcess={handleProcess}
            onDownload={() => {
              if (output) {
                downloadPdfBytes(output, t('pdfTools:reorderedFilename'))
                notifyPdfDownload()
              }
            }}
            onReset={() => { reset(); resetThumbs(); setOrder([]); setOutput(null) }}
            processing={processing}
            processingLabel={t('progress:reorderingPages')}
            statusLabel={t('progress:reorderingPages')}
            canProcess={effectiveOrder.length > 0}
            canDownload={Boolean(output)}
          />
        </div>
      )}
    </ToolLayout>
  )
}