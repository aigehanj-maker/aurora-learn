import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Sparkles } from 'lucide-react'

interface PageHeaderProps {
  pageNumber: string
  category: string
  title: string
  subtitle: string
  phaseLabel?: string
  actions?: ReactNode
}

export function PageHeader({
  pageNumber,
  category,
  title,
  subtitle,
  phaseLabel = 'Phase 01 UI Preview',
  actions,
}: PageHeaderProps) {
  return (
    <header className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="violet">
            <span className="font-mono text-[11px]">{pageNumber}</span>
            <span>•</span>
            <span>{category}</span>
          </Badge>
          <Badge variant="cyan">
            <Sparkles className="h-3 w-3" />
            <span>{phaseLabel}</span>
          </Badge>
        </div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--aurora-text)] sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm text-[var(--aurora-text-secondary)] sm:text-base">
          {subtitle}
        </p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </header>
  )
}
