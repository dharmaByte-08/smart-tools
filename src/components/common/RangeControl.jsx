import { useId } from 'react'
import { useTranslation } from 'react-i18next'

/** Accessible range input with linked label and aria-valuetext. */
export function RangeControl({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  disabled = false,
  valueText,
  className = '',
  describedBy,
}) {
  const inputId = useId()
  const { t } = useTranslation('a11y')

  const ariaValueText =
    valueText ??
    (max <= 100 && min >= 0
      ? t('qualityValue', { percent: value })
      : String(value))

  return (
    <div className={`space-y-2 ${className}`}>
      <label htmlFor={inputId} className="block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </label>
      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={ariaValueText}
        aria-describedby={describedBy}
        onChange={onChange}
        className="focus-ring w-full disabled:cursor-not-allowed disabled:opacity-50"
      />
    </div>
  )
}