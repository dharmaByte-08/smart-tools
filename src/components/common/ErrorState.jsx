import { AlertTriangle } from 'lucide-react'
import { Button } from './Button'

export function ErrorState({ title, description, onRetry }) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/40">
      <AlertTriangle className="mx-auto mb-2 size-8 text-red-600" />
      <h3 className="font-semibold text-red-900 dark:text-red-100">{title}</h3>
      {description && <p className="mt-1 text-sm text-red-800 dark:text-red-200">{description}</p>}
      {onRetry && (
        <Button className="mt-4" variant="secondary" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  )
}