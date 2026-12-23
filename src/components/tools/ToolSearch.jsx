import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/common/Input'

export function ToolSearch({ value, onChange, className = '' }) {
  const { t } = useTranslation('common')

  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t('searchPlaceholder')}
        className="pl-9"
        aria-label={t('searchPlaceholder')}
      />
    </div>
  )
}