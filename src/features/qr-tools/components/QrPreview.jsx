import { useTranslation } from 'react-i18next'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'

export function QrPreview({ dataUrl, alt, generating }) {
  const { t } = useTranslation('qrTools')
  if (generating) return <LoadingSpinner label={t('generating')} />
  if (!dataUrl) {
    return (
      <div className="flex min-h-56 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500 dark:border-slate-600 dark:bg-slate-900/50">
        {t('previewEmpty')}
      </div>
    )
  }
  return (
    <div className="flex justify-center rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <img src={dataUrl} alt={alt || t('qrPreviewAlt')} className="size-64 max-w-full" />
    </div>
  )
}