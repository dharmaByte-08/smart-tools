/**
 * Reserved responsive ad container for future AdSense integration.
 * Not shown in Phase 1 to avoid layout shift before approval.
 */
export function AdSlot({ slotId = 'default', className = '' }) {
  if (!import.meta.env.VITE_ENABLE_ADS) {
    return null
  }

  return (
    <div
      data-ad-slot={slotId}
      className={`mx-auto flex min-h-[90px] w-full max-w-4xl items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-xs text-slate-400 dark:border-slate-700 dark:bg-slate-900 ${className}`}
      aria-hidden
    >
      Ad slot: {slotId}
    </div>
  )
}