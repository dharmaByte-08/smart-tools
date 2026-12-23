/** Optional scannable summary shown above full legal sections (pageContent.summary). */
export function LegalSummary({ summary }) {
  if (!summary || typeof summary !== 'object') return null
  const bullets = Array.isArray(summary.bullets) ? summary.bullets.filter(Boolean) : []
  if (!summary.title && bullets.length === 0) return null

  return (
    <aside
      className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900/50"
      aria-labelledby={summary.title ? 'legal-summary-heading' : undefined}
    >
      {summary.title && (
        <h2 id="legal-summary-heading" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {summary.title}
        </h2>
      )}
      {bullets.length > 0 && (
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
          {bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </aside>
  )
}