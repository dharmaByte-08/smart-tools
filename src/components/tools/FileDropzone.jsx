import { useCallback, useId, useRef, useState } from 'react'
import { FileText, UploadCloud } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/common/Button'

const accentStyles = {
  primary: {
    drag: 'border-primary-400 bg-primary-50 dark:border-primary-500 dark:bg-primary-950/30',
    icon: 'text-primary-500',
  },
  rose: {
    drag: 'border-rose-400 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/20',
    icon: 'text-rose-500',
  },
}

function isPdfFile(file) {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
}

export function FileDropzone({
  accept,
  multiple = false,
  disabled = false,
  label,
  maxSizeMb,
  acceptLabel,
  accent = 'primary',
  filterPdf = false,
  onFileSelect,
}) {
  const inputRef = useRef(null)
  const inputId = useId()
  const { t } = useTranslation('common')
  const [dragOver, setDragOver] = useState(false)
  const styles = accentStyles[accent] || accentStyles.primary
  const Icon = accent === 'rose' ? FileText : UploadCloud

  const deliver = useCallback(
    (fileList) => {
      if (disabled || !fileList?.length) return
      let files = [...fileList]
      if (filterPdf) files = files.filter(isPdfFile)
      if (!files.length) return
      if (multiple) onFileSelect?.(files)
      else onFileSelect?.(files[0])
    },
    [disabled, filterPdf, multiple, onFileSelect]
  )

  const openPicker = () => {
    if (!disabled) inputRef.current?.click()
  }

  const onKeyDown = (e) => {
    if (disabled) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      openPicker()
    }
  }

  return (
    <div
      className={`rounded-xl border-2 border-dashed p-8 text-center transition ${
        dragOver ? styles.drag : 'border-slate-300 bg-slate-50 dark:border-slate-600 dark:bg-slate-900/50'
      }`}
      onDragOver={(e) => {
        e.preventDefault()
        if (!disabled) setDragOver(true)
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragOver(false)
        deliver(e.dataTransfer.files)
      }}
      onKeyDown={onKeyDown}
      tabIndex={disabled ? -1 : 0}
      role="group"
      aria-labelledby={`${inputId}-label`}
    >
      <Icon className={`mx-auto mb-3 size-10 ${styles.icon}`} aria-hidden />
      <p id={`${inputId}-label`} className="text-sm font-medium">
        {label || t('upload')}
      </p>
      <p className="text-muted mt-1 text-xs">{t('uploadDropHint')}</p>
      {acceptLabel && (
        <p className="text-muted mt-1 text-xs">
          {t('uploadAcceptTypes', { types: acceptLabel })}
        </p>
      )}
      {maxSizeMb != null && (
        <p className="text-muted mt-1 text-xs">
          {t('uploadMaxSizeNote', { max: maxSizeMb })}
        </p>
      )}
      <p className="text-muted mt-2 text-xs">{t('privacyLocal')}</p>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        className="sr-only"
        disabled={disabled}
        onChange={(e) => {
          deliver(e.target.files)
          e.target.value = ''
        }}
      />
      <Button type="button" className="mt-4" variant="secondary" disabled={disabled} onClick={openPicker}>
        {t('uploadBrowse')}
      </Button>
    </div>
  )
}