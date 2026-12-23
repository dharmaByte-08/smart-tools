import { lazy, Suspense } from 'react'
import { TOOL_ICON_LOADERS } from '@/config/toolIconLoaders'

const placeholder = <span className="inline-block size-5 shrink-0" aria-hidden />

const LAZY_ICONS = Object.fromEntries(
  Object.entries(TOOL_ICON_LOADERS).map(([name, loader]) => [
    name,
    lazy(async () => {
      const mod = await loader()
      return { default: mod.default }
    }),
  ])
)

export function ToolLazyIcon({ name, className = 'size-5' }) {
  const LazyIcon = name ? LAZY_ICONS[name] : null
  if (!LazyIcon) return placeholder

  return (
    <Suspense fallback={placeholder}>
      <LazyIcon className={className} aria-hidden />
    </Suspense>
  )
}