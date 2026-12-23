import { DownloadButton } from '@/components/tools/DownloadButton'
import { ResetButton } from '@/components/tools/ResetButton'
import { Button } from '@/components/common/Button'
import { useTranslation } from 'react-i18next'

import { ProcessingStatus } from '@/components/tools/ProcessingStatus'

export function ImageToolActions({
  onProcess,
  onDownload,
  onReset,
  processing,
  canProcess,
  canDownload,
  processingLabel,
  statusLabel,
}) {
  const { t } = useTranslation(['common', 'imageTools', 'progress'])
  const busyLabel = processingLabel || t('progress:processingImage')
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <Button onClick={onProcess} disabled={!canProcess || processing}>
          {processing ? busyLabel : t('imageTools:process')}
        </Button>
        <DownloadButton onClick={onDownload} disabled={!canDownload || processing} />
        <ResetButton onClick={onReset} disabled={processing} />
      </div>
      {processing && <ProcessingStatus label={statusLabel || busyLabel} />}
    </div>
  )
}