import { DownloadButton } from '@/components/tools/DownloadButton'
import { ResetButton } from '@/components/tools/ResetButton'
import { Button } from '@/components/common/Button'
import { ProcessingStatus } from '@/components/tools/ProcessingStatus'
import { useTranslation } from 'react-i18next'

export function PdfToolActions({
  onProcess,
  onDownload,
  onReset,
  processing,
  canProcess,
  canDownload,
  downloadLabel,
  showProcess = true,
  processingLabel,
  statusLabel,
}) {
  const { t } = useTranslation(['common', 'pdfTools', 'progress'])
  const busyLabel = processingLabel || t('progress:working')
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        {showProcess && (
          <Button onClick={onProcess} disabled={!canProcess || processing}>
            {processing ? busyLabel : t('pdfTools:process')}
          </Button>
        )}
        <DownloadButton onClick={onDownload} disabled={!canDownload || processing} label={downloadLabel} />
        <ResetButton onClick={onReset} disabled={processing} />
      </div>
      {processing && <ProcessingStatus label={statusLabel || busyLabel} />}
    </div>
  )
}