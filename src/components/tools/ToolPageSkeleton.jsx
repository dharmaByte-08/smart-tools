import { useTranslation } from 'react-i18next'
import { PageContainer } from '@/components/layout/PageContainer'

function Bone({ className = '' }) {
  return <div className={`rounded-md bg-slate-200 dark:bg-slate-800 ${className}`} aria-hidden />
}

export function ToolPageSkeleton() {
  const { t } = useTranslation('progress')

  return (
    <PageContainer className="py-6" role="status" aria-busy="true" aria-label={t('loadingTool')}>
      <div className="mb-6 flex flex-wrap gap-2">
        <Bone className="h-4 w-16" />
        <Bone className="h-4 w-24" />
        <Bone className="h-4 w-32" />
      </div>
      <header className="mb-8 max-w-3xl space-y-3">
        <Bone className="h-9 w-full max-w-md" />
        <Bone className="h-5 w-full" />
        <Bone className="h-5 w-full max-w-sm" />
      </header>
      <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <Bone className="mb-2 h-4 w-40" />
        <div className="mt-6 rounded-xl border-2 border-dashed border-slate-200 p-8 dark:border-slate-700">
          <Bone className="mx-auto size-10 rounded-full" />
          <Bone className="mx-auto mt-4 h-4 w-48" />
          <Bone className="mx-auto mt-2 h-3 w-64" />
          <Bone className="mx-auto mt-4 h-9 w-28 rounded-lg" />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Bone className="h-10 w-28 rounded-lg" />
          <Bone className="h-10 w-32 rounded-lg" />
          <Bone className="h-10 w-24 rounded-lg" />
        </div>
      </section>
      <p className="sr-only">{t('loadingTool')}</p>
    </PageContainer>
  )
}