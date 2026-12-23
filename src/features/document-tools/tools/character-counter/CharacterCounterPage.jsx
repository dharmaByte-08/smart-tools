import { useMemo, useState } from 'react'
import { getToolBySlug } from '@/config/tools'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { Alert } from '@/components/common/Alert'
import { useTranslation } from 'react-i18next'
import { TextAreaEditor } from '@/features/document-tools/components/TextAreaEditor'
import { TextStatsPanel } from '@/features/document-tools/components/TextStatsPanel'
import { analyzeText } from '@/features/document-tools/utils/textStats'

const tool = getToolBySlug('character-counter')
const KEYS = ['chars', 'charsNoSpaces', 'letters', 'digits', 'spaces', 'words']

export default function CharacterCounterPage() {
  const { t } = useTranslation('documentTools')
  const [text, setText] = useState('')
  const stats = useMemo(() => analyzeText(text), [text])

  return (
    <ToolLayout tool={tool}>
      <Alert variant="info" className="mb-4">
        {t('unicodeNote')}
      </Alert>
      <TextAreaEditor value={text} onChange={setText} />
      <div className="mt-6">
        <TextStatsPanel stats={stats} keys={KEYS} />
      </div>
    </ToolLayout>
  )
}