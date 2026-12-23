import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { PDF_MAX_MEGabytes } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Alert } from '@/components/common/Alert'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { PdfUploader } from '@/features/pdf-tools/components/PdfUploader'
import { PdfToolActions } from '@/features/pdf-tools/components/PdfToolActions'
import { usePdfFile } from '@/features/pdf-tools/hooks/usePdfFile'
import { optimizePdf } from '@/features/pdf-tools/services/compressPdf'
import { downloadPdfBytes, formatBytes, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { ResultSummary } from '@/features/image-tools/components/ResultSummary'
import { PdfReadingStatus } from '@/components/tools/PdfReadingStatus'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('pdf-compressor')

export default function PdfCompressorPage() {
  const { t } = useTranslation(['pdfTools', 'progress'])
  const { pdf: notifyPdfDownload } = useDownloadToast()
  const { file, buffer, errorKey, loading, selectFile, reset, setErrorKey } = usePdfFile()
  const [processing, setProcessing] = useState(false)
  const [output, setOutput] = useState(null)

  const handleProcess = async () => {
    if (!buffer) return
    setProcessing(true)
    try {
      setOutput(await optimizePdf(buffer))
    } catch (err) {
      setErrorKey(pdfErrorKey(err))
    } finally {
      setProcessing(false)
    }
  }

  return (
    <ToolLayout tool={tool}>
      <Alert variant="warning" className="mb-4">
        <strong className="block">{t('compressHonestTitle')}</strong>
        {t('compressHonestBody')}
      </Alert>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: PDF_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      <PdfReadingStatus loading={loading} />
      {!file && <PdfUploader onFileSelect={selectFile} disabled={loading || processing} />}
      {file && (
        <div className="space-y-4">
          <p className="text-sm">{file.name} — {formatBytes(file.size)}</p>
          <ResultSummary originalBytes={file.size} outputBytes={output?.length} />
          {output && output.length >= file.size && (
            <Alert variant="info">{t('noReduction')}</Alert>
          )}
          <PdfToolActions
            onProcess={handleProcess}
            onDownload={() => {
              if (output) {
                downloadPdfBytes(output, t('pdfTools:optimizedFilename'))
                notifyPdfDownload()
              }
            }}
            onReset={() => { reset(); setOutput(null) }}
            processing={processing || loading}
            processingLabel={t('progress:compressingPdf')}
            statusLabel={t('progress:compressingPdf')}
            canProcess
            canDownload={Boolean(output)}
          />
        </div>
      )}
    </ToolLayout>
  )
}