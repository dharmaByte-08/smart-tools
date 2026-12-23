import { useTranslation } from 'react-i18next'

export function ToolMetaPanels({ formatList, tipList }) {
  const { t } = useTranslation('common')

  if (!formatList.length && !tipList.length) return null

  return (
    <div className="mt-4 space-y-4">
      {formatList.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t('supportedFormats')}</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {formatList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
      {tipList.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t('toolTips')}</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {tipList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}