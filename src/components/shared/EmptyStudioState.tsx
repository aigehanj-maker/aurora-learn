import type { ReactNode } from 'react'
import { GlassCard } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Info } from 'lucide-react'

interface EmptyStudioStateProps {
  illustration: ReactNode
  badge?: string
  title: string
  description: string
  action?: ReactNode
  secondaryAction?: ReactNode
}

export function EmptyStudioState({
  illustration,
  badge = 'Empty Library • Dynamic Content Ready',
  title,
  description,
  action,
  secondaryAction,
}: EmptyStudioStateProps) {
  return (
    <GlassCard className="relative overflow-hidden p-8 text-center sm:p-10">
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <div className="mb-4">{illustration}</div>
        <Badge variant="mint" className="mb-3">
          <Info className="h-3 w-3" />
          <span>{badge}</span>
        </Badge>
        <h2 className="font-display text-xl font-semibold text-[var(--aurora-text)] sm:text-2xl">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--aurora-text-secondary)] sm:text-base">
          {description}
        </p>
        {(action || secondaryAction) && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {action}
            {secondaryAction}
          </div>
        )}
      </div>
    </GlassCard>
  )
}
