import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/common/Input'
import { Textarea } from '@/components/common/Textarea'
import { Button } from '@/components/common/Button'
import { Alert } from '@/components/common/Alert'
import { openMailto } from '@/utils/mailto'
import { siteConfig } from '@/config/site'

export function FeatureRequestForm() {
  const { t } = useTranslation(['forms'])
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const body = [
      t('forms:feature.mailBodyIntro'),
      '',
      `${t('forms:feature.titleLabel')}: ${title}`,
      '',
      details,
    ].join('\n')
    openMailto({
      subject: t('forms:feature.mailSubject', { title, site: siteConfig.name }),
      body,
    })
    setSubmitted(true)
  }

  return (
    <div className="mt-8">
      <Alert variant="info">{t('forms:common.mailtoNote')}</Alert>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        <Input name="title" label={t('forms:feature.titleLabel')} value={title} onChange={(e) => setTitle(e.target.value)} required />
        <Textarea
          name="details"
          label={t('forms:feature.detailsLabel')}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          rows={8}
          required
        />
        <Button type="submit">{t('forms:feature.submit')}</Button>
      </form>
      {submitted && (
        <Alert variant="success" className="mt-4">
          {t('forms:common.mailtoOpened')}
        </Alert>
      )}
    </div>
  )
}