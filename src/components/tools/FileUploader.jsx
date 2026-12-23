import { FileDropzone } from '@/components/tools/FileDropzone'

/** Generic single-file zone (e.g. fallback tool page). */
export function FileUploader({ accept, onFileSelect, disabled, label, acceptLabel, maxSizeMb }) {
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