import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { formatBytes } from '../utils/pdfDownload'

export function MultiPdfFileList({ files, onRemove, onMoveUp, onMoveDown }) {
  const { t } = useTranslation('a11y')

  if (!files.length) return null
  return (
    <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-700 dark:border-slate-700">
      {files.map((file, index) => {
        const position = index + 1
        const total = files.length
        const name = file.name
        return (
          <li key={`${file.name}-${index}`} className="flex items-center gap-2 px-3 py-2 text-sm">
            <span className="flex-1 truncate font-medium">{name}</span>
            <span className="text-muted text-xs">{formatBytes(file.size)}</span>
            <button
              type="button"
              className="focus-ring rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => onMoveUp(index)}
              disabled={index === 0}
              aria-label={t('moveFileUp', { name, position, total })}
            >
              <ChevronUp className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              className="focus-ring rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => onMoveDown(index)}
              disabled={index === files.length - 1}
              aria-label={t('moveFileDown', { name, position, total })}
            >
              <ChevronDown className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              className="focus-ring rounded p-1 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
              onClick={() => onRemove(index)}
              aria-label={t('removeFile', { name })}
            >
              <Trash2 className="size-4" aria-hidden />
            </button>
          </li>
        )
      })}
    </ul>
  )
}