import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export function FAQAccordion({ items, allowMultiple = false, defaultOpenIndex = 0 }) {
  const baseId = useId()
  const [singleOpen, setSingleOpen] = useState(defaultOpenIndex)
  const [multiOpen, setMultiOpen] = useState(() =>
    defaultOpenIndex >= 0 ? new Set([defaultOpenIndex]) : new Set()
  )

  const isOpen = (index) =>
    allowMultiple ? multiOpen.has(index) : singleOpen === index

  const toggle = (index) => {
    if (allowMultiple) {
      setMultiOpen((prev) => {
        const next = new Set(prev)
        if (next.has(index)) next.delete(index)
        else next.add(index)
        return next
      })
    } else {
      setSingleOpen((prev) => (prev === index ? -1 : index))
    }
  }

  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-700 dark:border-slate-700">
      {items.map((item, index) => {
        const open = isOpen(index)
        const triggerId = `${baseId}-trigger-${index}`
        const panelId = `${baseId}-panel-${index}`
        return (
          <div key={`${item.question}-${index}`} className="bg-white dark:bg-slate-900">
            <button
              id={triggerId}
              type="button"
              className="focus-ring flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-medium"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => toggle(index)}
            >
              {item.question}
              <ChevronDown
                className={`size-4 shrink-0 motion-safe:transition motion-reduce:transition-none ${open ? 'motion-safe:rotate-180' : ''}`}
                aria-hidden
              />
            </button>
            <div id={panelId} role="region" aria-labelledby={triggerId} hidden={!open}>
              <p className="px-4 pb-4 text-sm text-slate-600 dark:text-slate-300">{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}