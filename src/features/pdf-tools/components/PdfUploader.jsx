import { PDF_MAX_MEGabytes } from '@/constants/fileLimits'
import { FileDropzone } from '@/components/tools/FileDropzone'

export function PdfUploader({ onFileSelect, disabled, multiple = false, label }) {
  return (
    <FileDropzone
      accept="application/pdf"
      multiple={multiple}
      onFileSelect={onFileSelect}
      disabled={disabled}
      label={label}
      maxSizeMb={PDF_MAX_MEGabytes}
      acceptLabel="PDF"
      accent="rose"
      filterPdf
    />
  )
}