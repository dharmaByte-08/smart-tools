import { useParams, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getToolBySlug } from '@/config/tools'
import { localizedPath } from '@/utils/paths'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { FileUploader } from '@/components/tools/FileUploader'
import { Alert } from '@/components/common/Alert'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/common/Button'

export default function GenericToolPage() {
  const { slug, lang = 'en' } = useParams()
  const { t } = useTranslation('common')
  const tool = getToolBySlug(slug)

  if (!tool) {
    return <Navigate to={localizedPath(lang, '404')} replace />
  }

  return (
    <ToolLayout tool={tool}>
      <Alert variant="warning" className="mb-6">
        <strong className="block font-semibold">{t('comingSoon')}</strong>
        {t('comingSoonDetail')}
      </Alert>
      <FileUploader accept="" onFileSelect={() => {}} disabled />
      <EmptyState
        title={t('comingSoon')}
        description={t('comingSoonDetail')}
        action={<Button disabled variant="secondary">{t('processing')}</Button>}
      />
    </ToolLayout>
  )
}