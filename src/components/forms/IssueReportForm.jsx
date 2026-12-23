import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/common/Input'
import { Textarea } from '@/components/common/Textarea'
import { Button } from '@/components/common/Button'
import { Alert } from '@/components/common/Alert'
import { openMailto } from '@/utils/mailto'
import { siteConfig } from '@/config/site'

export function IssueReportForm() {
  const { t } = useTranslation(['forms'])
  const [tool, setTool] = useState('')
  const [browser, setBrowser] = useState('')
  const [steps, setSteps] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const body = [
      t('forms:issue.mailBodyIntro'),
      '',
      `${t('forms:issue.toolLabel')}: ${tool || t('forms:common.notProvided')}`,
      `${t('forms:issue.browserLabel')}: ${browser || t('forms:common.notProvided')}`,
      '',
      steps,
    ].join('\n')
    openMailto({
      subject: t('forms:issue.mailSubject', { site: siteConfig.name }),
      body,
    })
    setSubmitted(true)
  }

  return (
    <div className="mt-8">
      <Alert variant="info">{t('forms:common.mailtoNote')}</Alert>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        <Input name="tool" label={t('forms:issue.toolLabel')} value={tool} onChange={(e) => setTool(e.target.value)} required />
        <Input
          name="browser"
          label={t('forms:issue.browserLabel')}
          placeholder={t('forms:issue.browserPlaceholder')}
          value={browser}
          onChange={(e) => setBrowser(e.target.value)}
        />
        <Textarea
          name="steps"
          label={t('forms:issue.detailsLabel')}
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
          rows={8}
          required
        />
        <Button type="submit">{t('forms:issue.submit')}</Button>
      </form>
      {submitted && (
        <Alert variant="success" className="mt-4">
          {t('forms:common.mailtoOpened')}
        </Alert>
      )}
    </div>
  )
}