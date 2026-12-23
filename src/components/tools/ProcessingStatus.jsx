import { LoadingSpinner } from '@/components/common/LoadingSpinner'

/** Indeterminate or page-step progress label (no fake percentages). */
export function ProcessingStatus({ label, className = '' }) {
  if (!label) return null
  return <LoadingSpinner label={label} className={`py-4 ${className}`} />
}