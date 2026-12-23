import { useState } from 'react'
import { getToolBySlug } from '@/config/tools'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Button } from '@/components/common/Button'
import { Alert } from '@/components/common/Alert'
import { useTranslation } from 'react-i18next'
import { TextAreaEditor } from '@/features/document-tools/components/TextAreaEditor'
import { TextOutputActions } from '@/features/document-tools/components/TextOutputActions'
import { removeExtraSpaces } from '@/features/document-tools/utils/cleanSpaces'

const tool = getToolBySlug('remove-extra-spaces')

export default function RemoveExtraSpacesPage() {
  const { t } = useTranslation('documentTools')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  const clean = () => setOutput(removeExtraSpaces(input))

  return (
    <ToolLayout tool={tool}>
      <Alert variant="info" className="mb-4">
        {t('unicodeNote')}
      </Alert>
      <TextAreaEditor value={input} onChange={setInput} />
      <Button type="button" className="mt-4" onClick={clean} disabled={!input.trim()}>
        {t('clean')}
      </Button>
      {output !== '' && (
        <div className="mt-6 space-y-3">
          <TextAreaEditor value={output} onChange={setOutput} label={t('output')} />
          <TextOutputActions text={output} filename="cleaned-text.txt" onReset={() => { setInput(''); setOutput('') }} />
        </div>
      )}
    </ToolLayout>
  )
}