import { RotateCcw } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/common/Button'

export function ResetButton({ onClick, disabled }) {
  const { t } = useTranslation('common')
  return (
    <Button variant="secondary" onClick={onClick} disabled={disabled}>
      <RotateCcw className="size-4" />
      {t('reset')}
    </Button>
  )
}