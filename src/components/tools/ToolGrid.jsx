import { TOOL_CATEGORIES } from '@/config/tools'
import { ToolCard } from './ToolCard'

export function ToolGrid({ tools }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tools.map((tool) => (
        <ToolCard
          key={tool.id}
          tool={tool}
          categoryColor={TOOL_CATEGORIES[tool.category]?.color || 'emerald'}
        />
      ))}
    </div>
  )
}