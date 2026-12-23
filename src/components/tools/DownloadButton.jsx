import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/common/Button'

export function DownloadButton({ onClick, disabled, label }) {
  const { t } = useTranslation('common')
  return (
    <Button onClick={onClick} disabled={disabled}>
      <Download className="size-4" />
      {label || t('download')}
    </Button>
  )
}