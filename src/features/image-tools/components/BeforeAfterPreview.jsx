export function BeforeAfterPreview({ beforeLabel, afterLabel, beforeSrc, afterSrc, beforeMeta, afterMeta }) {
  if (!beforeSrc && !afterSrc) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {beforeSrc && (
        <figure className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-950">
          <figcaption className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{beforeLabel}</figcaption>
          <img src={beforeSrc} alt="" className="mx-auto max-h-64 w-full object-contain" />
          {beforeMeta && <p className="mt-2 text-xs text-slate-500">{beforeMeta}</p>}
        </figure>
      )}
      {afterSrc && (
        <figure className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-950">
          <figcaption className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
            {afterLabel}
          </figcaption>
          <img src={afterSrc} alt="" className="mx-auto max-h-64 w-full object-contain" />
          {afterMeta && <p className="mt-2 text-xs text-slate-500">{afterMeta}</p>}
        </figure>
      )}
    </div>
  )
}