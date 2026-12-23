import { forwardRef } from 'react'
import { useTranslation } from 'react-i18next'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'

const styles = {
  info: 'border-slate-200 bg-white text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-100',
  warning: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100',
  error: 'border-red-200 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100',
}

const icons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertCircle,
  error: AlertCircle,
}

export const Alert = forwardRef(function Alert({ children, variant = 'info', onClose, className = '', ...rest }, ref) {
  const { t } = useTranslation('a11y')
  const Icon = icons[variant] || Info
  return (
    <div
      ref={ref}
      className={`flex items-start gap-3 rounded-lg border p-3 text-sm shadow-sm ${styles[variant]} ${className}`}
      {...rest}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div className="flex-1">{children}</div>
      {onClose && (
        <button type="button" onClick={onClose} className="focus-ring rounded p-0.5" aria-label={t('dismissAlert')}>
          <X className="size-4" />
        </button>
      )}
    </div>
  )
})