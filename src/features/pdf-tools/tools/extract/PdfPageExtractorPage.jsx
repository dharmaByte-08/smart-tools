import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { PDF_MAX_MEGabytes } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Input } from '@/components/common/Input'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { PdfUploader } from '@/features/pdf-tools/components/PdfUploader'
import { PdfToolActions } from '@/features/pdf-tools/components/PdfToolActions'
import { usePdfFile } from '@/features/pdf-tools/hooks/usePdfFile'
import { parsePageRangeInput } from '@/features/pdf-tools/utils/pageRange'
import { extractPagesToPdf } from '@/features/pdf-tools/services/splitPdf'
import { downloadPdfBytes, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { PdfReadingStatus } from '@/components/tools/PdfReadingStatus'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('pdf-page-extractor')

export default function PdfPageExtractorPage() {
  const { t } = useTranslation(['pdfTools', 'progress'])
  const { pdf: notifyPdfDownload } = useDownloadToast()
  const { file, buffer, pageCount, errorKey, loading, selectFile, reset, setErrorKey } = usePdfFile()
  const [range, setRange] = useState('')
  const [processing, setProcessing] = useState(false)
  const [output, setOutput] = useState(null)

  const effectiveRange = range || (pageCount ? `1-${pageCount}` : '')

  const handleProcess = async () => {
    if (!buffer) return
    setProcessing(true)
    const parsed = parsePageRangeInput(effectiveRange, pageCount)
    if (parsed.errorKey) {
      setErrorKey(parsed.errorKey)
      setProcessing(false)
      return
    }
    try {
      setOutput(await extractPagesToPdf(buffer, parsed.indices))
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
          <Input label={t('pageRange')} value={effectiveRange} onChange={(e) => setRange(e.target.value)} />
          <p className="text-xs text-slate-500">{t('pageRangeHint')}</p>
          <PdfToolActions
            onProcess={handleProcess}
            onDownload={() => {
              if (output) {
                downloadPdfBytes(output, t('pdfTools:extractedFilename'))
                notifyPdfDownload()
              }
            }}
            onReset={() => { reset(); setOutput(null) }}
            processing={processing || loading}
            processingLabel={t('progress:extractingPages')}
            statusLabel={t('progress:extractingPages')}
            canProcess={Boolean(effectiveRange.trim())}
            canDownload={Boolean(output)}
          />
        </div>
      )}
    </ToolLayout>
  )
}