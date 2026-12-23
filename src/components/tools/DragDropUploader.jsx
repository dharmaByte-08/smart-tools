import { IMAGE_MAX_MEGabytes } from '@/constants/fileLimits'
import { FileDropzone } from '@/components/tools/FileDropzone'

/** Image-oriented upload zone (single file). */
export function DragDropUploader({ accept, onFileSelect, disabled, label, acceptLabel = 'JPEG, PNG, WebP', maxSizeMb = IMAGE_MAX_MEGabytes }) {
  return (
    <FileDropzone
      accept={accept}
      onFileSelect={onFileSelect}
      disabled={disabled}
      label={label}
      acceptLabel={acceptLabel}
      maxSizeMb={maxSizeMb}
      accent="primary"
    />
  )
}