import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { PDF_MAX_MEGabytes } from '@/constants/fileLimits'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { PdfUploader } from '@/features/pdf-tools/components/PdfUploader'
import { MultiPdfFileList } from '@/features/pdf-tools/components/MultiPdfFileList'
import { PdfToolActions } from '@/features/pdf-tools/components/PdfToolActions'
import { mergePdfFiles } from '@/features/pdf-tools/services/mergePdf'
import { downloadPdfBytes, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { validatePdfFile } from '@/features/pdf-tools/utils/validation'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('pdf-merge')

export default function PdfMergePage() {
  const { t } = useTranslation(['pdfTools', 'progress'])
  const { pdf: notifyPdfDownload } = useDownloadToast()
  const [files, setFiles] = useState([])
  const [errorKey, setErrorKey] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [processLabel, setProcessLabel] = useState('')
  const [output, setOutput] = useState(null)

  const addFiles = (incoming) => {
    const next = [...files]
    for (const f of incoming) {
      const v = validatePdfFile(f)
      if (!v.ok) { setErrorKey(v.errorKey); return }
      next.push(f)
    }
    setErrorKey(null)
    setFiles(next)
    setOutput(null)
  }

  const handleProcess = async () => {
    if (files.length < 2) return
    setProcessing(true)
    setProcessLabel(t('progress:mergingPdfs'))
    setErrorKey(null)
    try {
      setOutput(
        await mergePdfFiles(files, (current, total) => {
          setProcessLabel(t('progress:mergingFile', { current, total }))
        })
      )
    } catch (err) {
      setErrorKey(pdfErrorKey(err))
    } finally {
      setProcessing(false)
      setProcessLabel('')
    }
  }

  const handleDownload = () => {
    if (output) {
      downloadPdfBytes(output, t('pdfTools:mergedFilename'))
      notifyPdfDownload()
    }
  }

  const reset = () => {
    setFiles([])
    setOutput(null)
    setErrorKey(null)
  }

  return (
    <ToolLayout tool={tool}>
      <p className="text-muted mb-4 text-xs">{t('maxSizeNote', { max: PDF_MAX_MEGabytes })}</p>
      <ImageToolError errorKey={errorKey} />
      <PdfUploader multiple onFileSelect={addFiles} disabled={processing} />
      <MultiPdfFileList
        files={files}
        onRemove={(i) => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
        onMoveUp={(i) => {
          if (i === 0) return
          setFiles((prev) => {
            const copy = [...prev]
            ;[copy[i - 1], copy[i]] = [copy[i], copy[i - 1]]
            return copy
          })
        }}
        onMoveDown={(i) => {
          setFiles((prev) => {
            if (i >= prev.length - 1) return prev
            const copy = [...prev]
            ;[copy[i], copy[i + 1]] = [copy[i + 1], copy[i]]
            return copy
          })
        }}
      />
      <div className="mt-6">
        <PdfToolActions
          onProcess={handleProcess}
          onDownload={handleDownload}
          onReset={reset}
          processing={processing}
          canProcess={files.length >= 2}
          canDownload={Boolean(output)}
          processingLabel={processLabel || t('progress:mergingPdfs')}
          statusLabel={processLabel}
        />
      </div>
    </ToolLayout>
  )
}