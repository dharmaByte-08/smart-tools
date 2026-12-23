/** Read optional per-tool FAQ, formats, tips, and limitations from i18n toolMeta namespace. */
export function getToolMeta(t, i18nKey) {
  const prefix = `${i18nKey}`

  const customFaq = t(`toolMeta:${prefix}.faq`, { returnObjects: true })
  const faq =
    Array.isArray(customFaq) && customFaq.length > 0 && customFaq[0]?.question
      ? customFaq
      : [
          { question: t('tools:toolPage.faqQ1'), answer: t('tools:toolPage.faqA1') },
          { question: t('tools:toolPage.faqQ2'), answer: t('tools:toolPage.faqA2') },
          { question: t('tools:toolPage.faqQ3'), answer: t('tools:toolPage.faqA3') },
        ]

  const limitations =
    t(`toolMeta:${prefix}.limitations`, { defaultValue: '' }) || t('tools:toolPage.limitations')

  const formats = t(`toolMeta:${prefix}.formats`, { returnObjects: true })
  const formatList = Array.isArray(formats) ? formats.filter(Boolean) : []

  const tips = t(`toolMeta:${prefix}.tips`, { returnObjects: true })
  const tipList = Array.isArray(tips) ? tips.filter(Boolean) : []

  return { faq, limitations, formatList, tipList }
}