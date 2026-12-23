import { useState } from 'react'
import { getToolBySlug } from '@/config/tools'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Button } from '@/components/common/Button'
import { Alert } from '@/components/common/Alert'
import { useTranslation } from 'react-i18next'
import { TextAreaEditor } from '@/features/document-tools/components/TextAreaEditor'
import { TextOutputActions } from '@/features/document-tools/components/TextOutputActions'
import { CASE_MODES, convertCase } from '@/features/document-tools/utils/caseConvert'

const tool = getToolBySlug('text-case-converter')
const MODE_LABELS = {
  upper: 'caseUpper',
  lower: 'caseLower',
  title: 'caseTitle',
  sentence: 'caseSentence',
  toggle: 'caseToggle',
}

export default function TextCaseConverterPage() {
  const { t } = useTranslation('documentTools')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  const apply = (mode) => setOutput(convertCase(input, mode))

  return (
    <ToolLayout tool={tool}>
      <Alert variant="info" className="mb-4">
        {t('unicodeNote')}
      </Alert>
      <TextAreaEditor value={input} onChange={setInput} />
      <div className="mt-4 flex flex-wrap gap-2">
        {CASE_MODES.map((mode) => (
          <Button key={mode} type="button" variant="secondary" size="sm" onClick={() => apply(mode)}>
            {t(MODE_LABELS[mode])}
          </Button>
        ))}
      </div>
      {output && (
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-semibold">{t('output')}</h3>
          <TextAreaEditor value={output} onChange={setOutput} label={t('output')} />
          <TextOutputActions text={output} filename="converted-text.txt" onReset={() => { setInput(''); setOutput('') }} />
        </div>
      )}
    </ToolLayout>
  )
}