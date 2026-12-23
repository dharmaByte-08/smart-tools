import { useTranslation } from 'react-i18next'

export function TextStatsPanel({ stats, keys }) {
  const { t } = useTranslation('documentTools')
  if (!stats) return null
  const entries = keys.map((key) => ({
    key,
    label: t(`stat.${key}`),
    value: stats[key],
  }))

  return (
    <dl className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-950 sm:grid-cols-3">
      {entries.map((item) => (
        <div key={item.key}>
          <dt className="text-slate-500">{item.label}</dt>
          <dd className="text-lg font-semibold text-slate-900 dark:text-white">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}