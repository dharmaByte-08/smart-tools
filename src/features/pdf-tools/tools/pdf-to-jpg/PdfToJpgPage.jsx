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
import { renderPdfPagesToJpeg } from '@/features/pdf-tools/services/pdfToImages'
import { downloadZipEntries, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { saveAs } from 'file-saver'
import { PdfReadingStatus } from '@/components/tools/PdfReadingStatus'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('pdf-to-jpg')

export default function PdfToJpgPage() {
  const { t } = useTranslation(['pdfTools', 'progress'])
  const { image: notifyImageDownload, zip: notifyZipDownload } = useDownloadToast()
  const { file, buffer, pageCount, errorKey, loading, selectFile, reset, setErrorKey } = usePdfFile()
  const [range, setRange] = useState('1')
  const [scale, setScale] = useState(1.5)
  const [processing, setProcessing] = useState(false)
  const [processLabel, setProcessLabel] = useState('')
  const [results, setResults] = useState(null)

  const handleProcess = async () => {
    if (!buffer) return
    setProcessing(true)
    setProcessLabel(t('progress:working'))
    setErrorKey(null)
    setResults(null)
    try {
      const parsed = parsePageRangeInput(range || `1-${pageCount}`, pageCount)
      if (parsed.errorKey) {
        setErrorKey(parsed.errorKey)
        return
      }
      const rendered = await renderPdfPagesToJpeg(buffer, parsed.indices, scale, (current, total) => {
        setProcessLabel(t('progress:renderingPage', { current, total }))
      })
      const base = file.name.replace(/\.pdf$/i, '')
      const entries = await Promise.all(
        rendered.map(async (r) => ({
          filename: `${base}-page-${r.page}.jpg`,
          bytes: new Uint8Array(await r.blob.arrayBuffer()),
        }))
      )
      setResults(entries)
    } catch (err) {
      setErrorKey(pdfErrorKey(err))
    } finally {
      setProcessing(false)
      setProcessLabel('')
    }
  }

  const handleDownload = async () => {
    if (!results) return
    if (results.length === 1) {
      saveAs(new Blob([results[0].bytes], { type: 'image/jpeg' }), results[0].filename)
      notifyImageDownload()
    } else {
      await downloadZipEntries(results, `${file.name.replace(/\.pdf$/i, '')}-pages.zip`)
      notifyZipDownload()
    }
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: PDF_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      <PdfReadingStatus loading={loading} />
      {!file && <PdfUploader onFileSelect={selectFile} disabled={loading || processing} />}
      {file && (
        <div className="space-y-4">
          <p className="text-sm">{file.name} — {t('pageCount', { count: pageCount })}</p>
          <Input label={t('pageRange')} value={range} onChange={(e) => setRange(e.target.value)} placeholder={`1-${pageCount}`} />
          <Input label={t('imageScale')} type="number" min={0.5} max={3} step={0.1} value={scale} onChange={(e) => setScale(Number(e.target.value))} />
          <PdfToolActions
            onProcess={handleProcess}
            onDownload={handleDownload}
            onReset={() => { reset(); setResults(null); setRange('1') }}
            processing={processing || loading}
            canProcess
            canDownload={Boolean(results)}
            downloadLabel={results?.length > 1 ? t('pdfTools:downloadZip') : undefined}
            processingLabel={processLabel || t('progress:working')}
            statusLabel={processLabel}
          />
        </div>
      )}
    </ToolLayout>
  )
}