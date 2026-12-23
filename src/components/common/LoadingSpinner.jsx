export function LoadingSpinner({ label, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 py-10 ${className}`} role="status" aria-busy="true">
      <span className="size-10 motion-safe:animate-spin rounded-full border-4 border-slate-200 border-t-primary-600 dark:border-slate-700 dark:border-t-primary-400" />
      {label && <p className="text-sm text-slate-600 dark:text-slate-300">{label}</p>}
    </div>
  )
}