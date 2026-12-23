import { Copy, Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { saveAs } from 'file-saver'
import { Button } from '@/components/common/Button'
import { useToast } from '@/app/providers/ToastProvider'
import { useDownloadToast } from '@/hooks/useDownloadToast'

export function TextOutputActions({ text, filename = 'text.txt', onReset }) {
  const { t } = useTranslation(['documentTools', 'common'])
  const { showToast } = useToast()
  const { text: notifyTextDownload } = useDownloadToast()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      showToast({ message: t('common:copied'), variant: 'success' })
    } catch {
      showToast({ message: t('documentTools:copyFailed'), variant: 'error' })
    }
  }

  const download = () => {
    saveAs(new Blob([text], { type: 'text/plain;charset=utf-8' }), filename)
    notifyTextDownload()
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button type="button" variant="secondary" onClick={copy} disabled={!text}>
        <Copy className="size-4" />
        {t('common:copy')}
      </Button>
      <Button type="button" variant="secondary" onClick={download} disabled={!text}>
        <Download className="size-4" />
        {t('common:download')}
      </Button>
      {onReset && (
        <Button type="button" variant="ghost" onClick={onReset}>
          {t('common:reset')}
        </Button>
      )}
    </div>
  )
}