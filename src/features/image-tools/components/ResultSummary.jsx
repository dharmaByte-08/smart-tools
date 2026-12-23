import { formatBytes, compressionPercent } from '@/features/image-tools/utils/formatBytes'

export function ResultSummary({ originalBytes, outputBytes, extra }) {
  if (outputBytes == null) return null
  const saved =
    originalBytes != null && outputBytes != null ? compressionPercent(originalBytes, outputBytes) : null

  return (
    <dl className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-950 sm:grid-cols-2">
      {originalBytes != null && (
        <>
          <dt className="text-slate-500">Original</dt>
          <dd className="font-medium">{formatBytes(originalBytes)}</dd>
        </>
      )}
      <dt className="text-slate-500">Output</dt>
      <dd className="font-medium">{formatBytes(outputBytes)}</dd>
      {saved != null && (
        <>
          <dt className="text-slate-500">Saved</dt>
          <dd className="font-medium text-emerald-600 dark:text-emerald-400">{saved}%</dd>
        </>
      )}
      {extra}
    </dl>
  )
}