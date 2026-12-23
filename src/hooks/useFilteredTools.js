import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { toolsRegistry } from '@/config/tools'

export function useFilteredTools(query, categoryId = null) {
  const { t } = useTranslation('tools')
  const normalized = query.trim().toLowerCase()

  return useMemo(() => {
    return toolsRegistry.filter((tool) => {
      if (categoryId && tool.category !== categoryId) return false
      if (!normalized) return true
      const title = t(`${tool.i18nKey}.title`).toLowerCase()
      const desc = t(`${tool.i18nKey}.shortDesc`).toLowerCase()
      return title.includes(normalized) || desc.includes(normalized) || tool.slug.includes(normalized)
    })
  }, [normalized, categoryId, t])
}