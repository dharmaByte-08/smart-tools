import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'

export function PageThumbnailGrid({
  thumbnails = [],
  loading,
  loadingLabel,
  selected = new Set(),
  onToggle,
  order,
  onMoveUp,
  onMoveDown,
  reorderMode = false,
  pageLabel,
}) {
  const { t } = useTranslation('a11y')
  const total = order?.length ?? thumbnails.length

  if (loading) return <LoadingSpinner label={loadingLabel} />

  const items = reorderMode && order
    ? order.map((pageIndex, pos) => {
        const thumb = thumbnails.find((t) => t.pageIndex === pageIndex)
        return { pageIndex, pos, objectUrl: thumb?.objectUrl }
      })
    : thumbnails.map((t) => ({ pageIndex: t.pageIndex, pos: t.pageIndex, objectUrl: t.objectUrl }))

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {items.map(({ pageIndex, pos, objectUrl }) => {
        const isSelected = selected.has(pageIndex)
        return (
          <div
            key={`${pageIndex}-${pos}`}
            className={`overflow-hidden rounded-lg border-2 bg-white dark:bg-slate-900 ${
              isSelected ? 'border-primary-500' : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <button
              type="button"
              className="focus-ring relative block w-full text-left"
              onClick={() => onToggle?.(pageIndex)}
            >
              {objectUrl ? (
                <img src={objectUrl} alt="" className="aspect-[3/4] w-full object-cover object-top" />
              ) : (
                <div className="flex aspect-[3/4] items-center justify-center bg-slate-100 text-xs">…</div>
              )}
              <span className="block border-t border-slate-200 px-2 py-1 text-xs font-medium dark:border-slate-700">
                {pageLabel ? pageLabel(pageIndex) : `Page ${pageIndex + 1}`}
              </span>
              {isSelected && (
                <span className="absolute right-2 top-2 rounded-full bg-primary-600 p-1 text-white">
                  <Check className="size-3" />
                </span>
              )}
            </button>
            {reorderMode && (
              <div className="flex border-t border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  className="focus-ring flex-1 py-1 text-xs hover:bg-slate-50 dark:hover:bg-slate-800"
                  onClick={() => onMoveUp?.(pos)}
                  disabled={pos === 0}
                  aria-label={t('movePageUp', { position: pos + 1, total })}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="focus-ring flex-1 py-1 text-xs hover:bg-slate-50 dark:hover:bg-slate-800"
                  onClick={() => onMoveDown?.(pos)}
                  disabled={pos === items.length - 1}
                  aria-label={t('movePageDown', { position: pos + 1, total })}
                >
                  ↓
                </button>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}