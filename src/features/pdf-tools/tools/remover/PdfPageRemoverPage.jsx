import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { PDF_MAX_MEGabytes, PDF_MAX_PAGES_THUMBNAILS } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Button } from '@/components/common/Button'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { ConfirmationDialog } from '@/components/common/ConfirmationDialog'
import { PdfUploader } from '@/features/pdf-tools/components/PdfUploader'
import { PageThumbnailGrid } from '@/features/pdf-tools/components/PageThumbnailGrid'
import { PdfToolActions } from '@/features/pdf-tools/components/PdfToolActions'
import { usePdfFile } from '@/features/pdf-tools/hooks/usePdfFile'
import { usePdfThumbnails } from '@/features/pdf-tools/hooks/usePdfThumbnails'
import { removePdfPages } from '@/features/pdf-tools/services/removePages'
import { downloadPdfBytes, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { PdfReadingStatus } from '@/components/tools/PdfReadingStatus'
import { usePreviewLoadingLabel } from '@/hooks/usePreviewLoadingLabel'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('pdf-page-remover')

export default function PdfPageRemoverPage() {
  const { t } = useTranslation(['pdfTools', 'common', 'progress'])
  const { pdf: notifyPdfDownload } = useDownloadToast()
  const { file, buffer, pageCount, errorKey, loading, selectFile, reset, setErrorKey } = usePdfFile()
  const { thumbnails, loading: thumbLoading, previewProgress, truncated, load, reset: resetThumbs, errorKey: thumbError } =
    usePdfThumbnails()
  const previewLabel = usePreviewLoadingLabel(thumbLoading, previewProgress)
  const [selected, setSelected] = useState(new Set())
  const [confirmOpen, setConfirmOpen] = useState(false)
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

  const runRemove = async () => {
    if (!buffer || !selected.size || selected.size >= pageCount) {
      setErrorKey(selected.size >= pageCount ? 'noPagesLeft' : 'invalidPageRange')
      setConfirmOpen(false)
      return
    }
    setProcessing(true)
    try {
      setOutput(await removePdfPages(buffer, [...selected]))
    } catch (err) {
      setErrorKey(pdfErrorKey(err))
    } finally {
      setProcessing(false)
      setConfirmOpen(false)
    }
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('pdfTools:maxSizeNote', { max: PDF_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey || thumbError} />
      <PdfReadingStatus loading={loading} />
      {!file && <PdfUploader onFileSelect={selectFile} disabled={loading} />}
      {file && (
        <div className="space-y-4">
          <p className="text-sm">{t('pdfTools:selectPages')}</p>
          {truncated && <p className="text-xs text-amber-600">{t('pdfTools:thumbsTruncated', { max: PDF_MAX_PAGES_THUMBNAILS })}</p>}
          <PageThumbnailGrid
            thumbnails={thumbnails}
            loading={thumbLoading}
            loadingLabel={previewLabel}
            selected={selected}
            onToggle={toggle}
            pageLabel={(i) => t('pdfTools:pageNumber', { n: i + 1 })}
          />
          <Button type="button" variant="secondary" onClick={() => setSelected(new Set())}>{t('pdfTools:clearSelection')}</Button>
          <PdfToolActions
            onProcess={() => setConfirmOpen(true)}
            onDownload={() => {
              if (output) {
                downloadPdfBytes(output, `updated-${file.name}`)
                notifyPdfDownload()
              }
            }}
            onReset={() => { reset(); resetThumbs(); setSelected(new Set()); setOutput(null) }}
            processing={processing}
            processingLabel={t('progress:removingPages')}
            statusLabel={t('progress:removingPages')}
            canProcess={selected.size > 0 && selected.size < pageCount}
            canDownload={Boolean(output)}
          />
        </div>
      )}
      <ConfirmationDialog
        open={confirmOpen}
        title={t('pdfTools:removeConfirmTitle')}
        message={t('pdfTools:removeConfirmMessage')}
        confirmLabel={t('common:confirm')}
        cancelLabel={t('common:cancel')}
        onConfirm={runRemove}
        onCancel={() => setConfirmOpen(false)}
      />
    </ToolLayout>
  )
}