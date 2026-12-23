import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SEOHead } from '@/components/seo/SEOHead'
import { PageContainer } from '@/components/layout/PageContainer'
import { Button } from '@/components/common/Button'
import { localizedPath } from '@/utils/paths'

export default function NotFoundPage() {
  const { lang = 'en' } = useParams()
  const { t } = useTranslation('common')

  return (
    <>
      <SEOHead title={t('notFoundTitle')} description={t('notFoundDescription')} path={`/${lang}/404`} noIndex />
      <PageContainer className="py-20 text-center">
        <p className="text-sm font-semibold text-primary-600">404</p>
        <h1 className="mt-2 text-3xl font-bold">{t('notFoundTitle')}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{t('notFoundDescription')}</p>
        <Link to={localizedPath(lang)} className="mt-6 inline-block">
          <Button type="button">{t('backHome')}</Button>
        </Link>
      </PageContainer>
    </>
  )
}