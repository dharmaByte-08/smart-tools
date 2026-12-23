import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Input } from '@/components/common/Input'
import { Textarea } from '@/components/common/Textarea'
import { Button } from '@/components/common/Button'
import { Alert } from '@/components/common/Alert'
import { openMailto } from '@/utils/mailto'
import { siteConfig } from '@/config/site'

export function ContactForm() {
  const { t } = useTranslation(['forms'])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const body = [
      t('forms:contact.mailBodyIntro'),
      '',
      `${t('forms:fields.name')}: ${name || t('forms:common.notProvided')}`,
      `${t('forms:fields.email')}: ${email || t('forms:common.notProvided')}`,
      '',
      message,
    ].join('\n')
    openMailto({
      subject: t('forms:contact.mailSubject', { site: siteConfig.name }),
      body,
    })
    setSubmitted(true)
  }

  return (
    <div className="mt-8">
      <Alert variant="info">{t('forms:common.mailtoNote')}</Alert>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        <Input
          name="name"
          label={t('forms:fields.name')}
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
        />
        <Input
          name="email"
          type="email"
          label={t('forms:fields.email')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
        <Textarea
          name="message"
          label={t('forms:fields.message')}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <Button type="submit">{t('forms:contact.submit')}</Button>
      </form>
      {submitted && (
        <Alert variant="success" className="mt-4">
          {t('forms:common.mailtoOpened')}
        </Alert>
      )}
      <p className="mt-4 text-sm text-slate-500">
        {t('forms:common.directEmail')}{' '}
        <a className="text-primary-600 underline" href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>
      </p>
    </div>
  )
}