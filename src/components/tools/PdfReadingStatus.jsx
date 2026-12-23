import { useTranslation } from 'react-i18next'
import { ProcessingStatus } from '@/components/tools/ProcessingStatus'

export function PdfReadingStatus({ loading }) {
  const { t } = useTranslation('progress')
  if (!loading) return null
  return <ProcessingStatus label={t('readingPdf')} />
}