import { useState } from 'react'
import { getToolBySlug } from '@/config/tools'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Button } from '@/components/common/Button'
import { Alert } from '@/components/common/Alert'
import { Input } from '@/components/common/Input'
import { Select } from '@/components/common/Select'
import { Checkbox } from '@/components/common/Checkbox'
import { useTranslation } from 'react-i18next'
import { TextAreaEditor } from '@/features/document-tools/components/TextAreaEditor'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { textToPdf } from '@/features/document-tools/services/textToPdf'
import { downloadPdfBytes, pdfErrorKey } from '@/features/pdf-tools/utils/pdfDownload'
import { DownloadButton } from '@/components/tools/DownloadButton'
import { ResetButton } from '@/components/tools/ResetButton'
import { ProcessingStatus } from '@/components/tools/ProcessingStatus'
import { useDownloadToast } from '@/hooks/useDownloadToast'

const tool = getToolBySlug('text-to-pdf')

export default function TextToPdfPage() {
  const { t } = useTranslation(['documentTools', 'common', 'progress'])
  const { pdf: notifyPdfDownload } = useDownloadToast()
  const [text, setText] = useState('')
  const [pageSize, setPageSize] = useState('a4')
  const [fontSize, setFontSize] = useState(12)
  const [margin, setMargin] = useState(56)
  const [portrait, setPortrait] = useState(true)
  const [fontScript, setFontScript] = useState('auto')
  const [processing, setProcessing] = useState(false)
  const [output, setOutput] = useState(null)
  const [errorKey, setErrorKey] = useState(null)

  const handleGenerate = async () => {
    if (!text.trim()) {
      setErrorKey('emptyText')
      return
    }
    setProcessing(true)
    setErrorKey(null)
    setOutput(null)
    try {
      setOutput(await textToPdf(text, { pageSize, portrait, margin: Number(margin), fontSize: Number(fontSize), fontScript }))
    } catch (err) {
      const msg = err?.message?.toLowerCase() || ''
      setErrorKey(msg.includes('font') ? 'fontLoadFailed' : pdfErrorKey(err))
    } finally {
      setProcessing(false)
    }
  }

  const reset = () => {
    setText('')
    setOutput(null)
    setErrorKey(null)
  }

  return (
    <ToolLayout tool={tool}>
      <Alert variant="info" className="mb-4">
        {t('documentTools:unicodeNote')} {t('documentTools:fontHint')}
      </Alert>
      <ImageToolError errorKey={errorKey} />
      <TextAreaEditor value={text} onChange={setText} disabled={processing} />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Select
          label={t('documentTools:pageSize')}
          value={pageSize}
          onChange={(e) => setPageSize(e.target.value)}
          options={[
            { value: 'a4', label: 'A4' },
            { value: 'letter', label: 'Letter' },
          ]}
        />
        <Select
          label={t('documentTools:fontScript')}
          value={fontScript}
          onChange={(e) => setFontScript(e.target.value)}
          options={[
            { value: 'auto', label: t('documentTools:fontAuto') },
            { value: 'latin', label: t('documentTools:fontLatin') },
            { value: 'gujarati', label: t('documentTools:fontGujarati') },
            { value: 'devanagari', label: t('documentTools:fontDevanagari') },
          ]}
        />
        <Input label={t('documentTools:fontSize')} type="number" min={8} max={28} value={fontSize} onChange={(e) => setFontSize(e.target.value)} />
        <Input label={t('documentTools:margin')} type="number" min={18} value={margin} onChange={(e) => setMargin(e.target.value)} />
        <Checkbox label={t('documentTools:portrait')} checked={portrait} onChange={(e) => setPortrait(e.target.checked)} />
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button type="button" onClick={handleGenerate} disabled={processing}>
          {processing ? t('progress:generatingPdf') : t('documentTools:generatePdf')}
        </Button>
        <DownloadButton
          disabled={!output || processing}
          onClick={() => {
            if (output) {
              downloadPdfBytes(output, 'document.pdf')
              notifyPdfDownload()
            }
          }}
        />
        <ResetButton onClick={reset} disabled={processing} />
      </div>
      {processing && <ProcessingStatus label={t('progress:generatingPdf')} />}
    </ToolLayout>
  )
}