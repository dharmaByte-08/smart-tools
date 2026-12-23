import { Link, useParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { localizedPath } from '@/utils/paths'

export function Breadcrumb({ items = [] }) {
  const { lang = 'en' } = useParams()

  return (
    <nav aria-label="Breadcrumb" className="text-muted mb-4 text-sm">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-1">
              {index > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
              {isLast || !item.to ? (
                <span className="font-medium text-slate-900 dark:text-slate-100" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link to={localizedPath(lang, item.to)} className="hover:text-primary-600 dark:hover:text-primary-400">
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}