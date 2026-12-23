import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Button } from '@/components/common/Button'
import { Alert } from '@/components/common/Alert'
import { ImageToolError } from '@/features/image-tools/components/ImageToolError'
import { useQrScanner, isSecureCameraContext } from '@/features/qr-tools/hooks/useQrScanner'
import { QrCopyResult } from '@/features/qr-tools/components/QrDownloadActions'
import { ProcessingStatus } from '@/components/tools/ProcessingStatus'

const tool = getToolBySlug('qr-code-scanner')

export default function QrScannerPage() {
  const { t } = useTranslation(['qrTools', 'common', 'progress'])
  const fileRef = useRef(null)
  const {
    result,
    errorKey,
    cameraActive,
    scanning,
    startCamera,
    stopCamera,
    scanFile,
    reset,
    scannerElementId,
  } = useQrScanner()
  const canUseCamera = isSecureCameraContext()

  return (
    <ToolLayout tool={tool}>
      <ImageToolError errorKey={errorKey} />
      {scanning && <ProcessingStatus label={t('progress:scanning')} />}
      <Alert variant="info" className="mb-4">
        {t('untrustedLinkNote')}
      </Alert>
      {!canUseCamera && (
        <Alert variant="warning" className="mb-4">
          {t('cameraRequiresHttps')}
        </Alert>
      )}
      <div className="flex flex-wrap gap-2">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => scanFile(e.target.files?.[0])}
        />
        <Button type="button" variant="secondary" disabled={scanning} onClick={() => fileRef.current?.click()}>
          {t('scanFromFile')}
        </Button>
        {canUseCamera && !cameraActive && (
          <Button type="button" disabled={scanning} onClick={startCamera}>
            {t('useCamera')}
          </Button>
        )}
        {cameraActive && (
          <Button type="button" variant="secondary" onClick={stopCamera}>
            {t('stopCamera')}
          </Button>
        )}
        <Button type="button" variant="ghost" onClick={reset}>
          {t('common:reset')}
        </Button>
      </div>
      <div
        id={scannerElementId}
        className="mt-4 min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-700"
      />
      {result && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
          <h3 className="text-sm font-semibold">{t('scanResult')}</h3>
          <p className="mt-2 break-all text-sm text-slate-700 dark:text-slate-200">{result}</p>
          <div className="mt-3">
            <QrCopyResult text={result} />
          </div>
        </div>
      )}
    </ToolLayout>
  )
}