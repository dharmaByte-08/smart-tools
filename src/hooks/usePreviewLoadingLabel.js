import { useTranslation } from 'react-i18next'

/** Localized thumbnail preview status from hook progress. */
export function usePreviewLoadingLabel(loading, previewProgress) {
  const { t } = useTranslation('progress')
  if (!loading) return null
  if (previewProgress?.current && previewProgress?.total) {
    return t('previewsProgress', previewProgress)
  }
  return t('loadingPreviews')
}