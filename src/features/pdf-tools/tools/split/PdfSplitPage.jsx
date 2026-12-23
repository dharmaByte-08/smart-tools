import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { PDF_MAX_MEGabytes } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Input } from '@/components/common/Input'
import { Checkbox } from '@/components/common/Checkbox'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { PdfUploader } from '@/features/pdf-tools/components/PdfUploader'
import { PdfToolActions } from '@/features/pdf-tools/components/PdfToolActions'
import { usePdfFile } from '@/features/pdf-tools/hooks/usePdfFile'
import { parsePageRangeInput } from '@/features/pdf-tools/utils/pageRange'
import { extractPagesToPdf, splitPdfToSeparateFiles } from '@/features/pdf-tools/services/splitPdf'
import { downloadPdfBytes, downloadZipEntries, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { PdfReadingStatus } from '@/components/tools/PdfReadingStatus'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('pdf-split')

export default function PdfSplitPage() {
  const { t } = useTranslation(['pdfTools', 'progress'])
  const { pdf: notifyPdfDownload, zip: notifyZipDownload } = useDownloadToast()
  const { file, buffer, pageCount, errorKey, loading, selectFile, reset, setErrorKey } = usePdfFile()
  const [range, setRange] = useState('')
  const [splitAll, setSplitAll] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [processLabel, setProcessLabel] = useState('')
  const [zipReady, setZipReady] = useState(null)
  const [singleReady, setSingleReady] = useState(null)

  const handleProcess = async () => {
    if (!buffer || !file) return
    setProcessing(true)
    setProcessLabel(t('progress:splittingPages'))
    setErrorKey(null)
    setZipReady(null)
    setSingleReady(null)
    try {
      const base = file.name.replace(/\.pdf$/i, '')
      if (splitAll) {
        setZipReady(
          await splitPdfToSeparateFiles(buffer, base, pageCount, (current, total) => {
            setProcessLabel(t('progress:splittingPage', { current, total }))
          })
        )
      } else {
        const parsed = parsePageRangeInput(range, pageCount)
        if (parsed.errorKey) {
          setErrorKey(parsed.errorKey)
          return
        }
        setProcessLabel(t('progress:extractingPages'))
        setSingleReady(await extractPagesToPdf(buffer, parsed.indices))
      }
    } catch (err) {
      setErrorKey(pdfErrorKey(err))
    } finally {
      setProcessing(false)
      setProcessLabel('')
    }
  }

  const handleDownload = () => {
    if (zipReady) {
      downloadZipEntries(zipReady, `${file.name.replace(/\.pdf$/i, '')}-split.zip`)
      notifyZipDownload()
    } else if (singleReady) {
      downloadPdfBytes(singleReady, `split-${file.name}`)
      notifyPdfDownload()
    }
  }

  const handleReset = () => {
    reset()
    setRange('')
    setSplitAll(false)
    setZipReady(null)
    setSingleReady(null)
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: PDF_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      <PdfReadingStatus loading={loading} />
      {!file && <PdfUploader onFileSelect={selectFile} disabled={loading || processing} />}
      {file && (
        <div className="space-y-4">
          <p className="text-sm font-medium">{file.name} — {t('pageCount', { count: pageCount })}</p>
          <Checkbox label={t('splitAllPages')} checked={splitAll} onChange={(e) => setSplitAll(e.target.checked)} />
          {!splitAll && (
            <>
              <Input label={t('pageRange')} value={range} onChange={(e) => setRange(e.target.value)} placeholder="1-3, 5" />
              <p className="text-xs text-slate-500">{t('pageRangeHint')}</p>
            </>
          )}
          <PdfToolActions
            onProcess={handleProcess}
            onDownload={handleDownload}
            onReset={handleReset}
            processing={processing || loading}
            canProcess={splitAll || Boolean(range.trim())}
            canDownload={Boolean(zipReady || singleReady)}
            downloadLabel={zipReady ? t('pdfTools:downloadZip') : t('pdfTools:downloadPdf')}
            processingLabel={processLabel || t('progress:splittingPages')}
            statusLabel={processLabel}
          />
        </div>
      )}
    </ToolLayout>
  )
}