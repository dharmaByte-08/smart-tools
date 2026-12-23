import { useTranslation } from 'react-i18next'

export function TextAreaEditor({ value, onChange, disabled, placeholder, rows = 12, label }) {
  const { t } = useTranslation('documentTools')
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label || t('yourText')}
      </span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        rows={rows}
        placeholder={placeholder || t('placeholder')}
        className="focus-ring w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm leading-relaxed dark:border-slate-600 dark:bg-slate-900"
      />
    </label>
  )
}