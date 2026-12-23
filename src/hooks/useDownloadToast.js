import { useTranslation } from 'react-i18next'
import { useToast } from '@/app/providers/ToastProvider'
import { notifyDownloadSuccess } from '@/utils/downloadFeedback'

export function useDownloadToast() {
  const { showToast } = useToast()
  const { t } = useTranslation('progress')

  return {
    image: () => notifyDownloadSuccess(showToast, t('downloadSuccessImage')),
    pdf: () => notifyDownloadSuccess(showToast, t('downloadSuccessPdf')),
    zip: () => notifyDownloadSuccess(showToast, t('downloadSuccessZip')),
    qr: () => notifyDownloadSuccess(showToast, t('downloadSuccessQr')),
    text: () => notifyDownloadSuccess(showToast, t('downloadSuccessText')),
    exportFile: () => notifyDownloadSuccess(showToast, t('downloadSuccessExport')),
  }
}