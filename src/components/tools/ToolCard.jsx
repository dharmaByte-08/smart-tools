import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toolPath } from '@/utils/paths'
import { ToolLazyIcon } from '@/components/tools/ToolLazyIcon'

const colorMap = {
  emerald: 'from-emerald-500/15 to-emerald-500/5 text-emerald-700 dark:text-emerald-300',
  rose: 'from-rose-500/15 to-rose-500/5 text-rose-700 dark:text-rose-300',
  violet: 'from-violet-500/15 to-violet-500/5 text-violet-700 dark:text-violet-300',
  sky: 'from-sky-500/15 to-sky-500/5 text-sky-700 dark:text-sky-300',
}

export function ToolCard({ tool, categoryColor = 'emerald' }) {
  const { lang = 'en' } = useParams()
  const { t } = useTranslation(['tools', 'common'])
  const gradient = colorMap[categoryColor] || colorMap.emerald

  return (
    <Link
      to={toolPath(lang, tool.slug)}
      className="group motion-safe:transition flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm motion-safe:hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-primary-800"
    >
      <div className={`mb-4 inline-flex w-fit rounded-lg bg-gradient-to-br p-2.5 ${gradient}`}>
        <ToolLazyIcon name={tool.iconName} className="size-5" />
      </div>
      <h3 className="text-base font-semibold text-slate-900 group-hover:text-primary-700 dark:text-white dark:group-hover:text-primary-300">
        {t(`${tool.i18nKey}.title`)}
      </h3>
      <p className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-400">{t(`${tool.i18nKey}.shortDesc`)}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400">
        {t('common:openTool')}
        <ArrowRight className="size-4 motion-safe:transition motion-safe:group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}