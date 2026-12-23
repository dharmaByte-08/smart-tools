import { Copy, Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { saveAs } from 'file-saver'
import { Button } from '@/components/common/Button'
import { useToast } from '@/app/providers/ToastProvider'
import { useDownloadToast } from '@/hooks/useDownloadToast'
import { dataUrlToBlob } from '../services/qrGenerate'
export function QrDownloadActions({ dataUrl, svg, filename = 'qrcode.png', disabled }) {
  const { t } = useTranslation('qrTools')
  const { qr } = useDownloadToast()

  const downloadPng = () => {
    if (!dataUrl) return
    saveAs(dataUrlToBlob(dataUrl), filename)
    qr()
  }

  const downloadSvg = () => {
    if (!svg) return
    const blob = new Blob([svg], { type: 'image/svg+xml' })
    saveAs(blob, filename.replace(/\.png$/i, '.svg'))
    qr()
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button type="button" disabled={disabled || !dataUrl} onClick={downloadPng}>
        <Download className="size-4" />
        {t('downloadPng')}
      </Button>
      {svg && (
        <Button type="button" variant="secondary" disabled={disabled} onClick={downloadSvg}>
          <Download className="size-4" />
          {t('downloadSvg')}
        </Button>
      )}
    </div>
  )
}

export function QrCopyResult({ text, label }) {
  const { t } = useTranslation(['qrTools', 'common'])
  const { showToast } = useToast()
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      showToast({ message: t('common:copied'), variant: 'success' })
    } catch {
      showToast({ message: t('qrTools:copyFailed'), variant: 'error' })
    }
  }
  return (
    <Button type="button" variant="secondary" onClick={copy}>
      <Copy className="size-4" />
      {label || t('common:copy')}
    </Button>
  )
}