import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide border transition-colors',
  {
    variants: {
      variant: {
        violet:
          'bg-[#DDD6FE] text-[#3B0764] border-[#C4B5FD] dark:bg-violet-500/20 dark:text-violet-200 dark:border-violet-400/30',
        cyan:
          'bg-[#BAE6FE] text-[#0C4A6E] border-[#7DD3FC] dark:bg-cyan-500/15 dark:text-cyan-200 dark:border-cyan-400/30',
        mint:
          'bg-[#BBF7D0] text-[#064E3B] border-[#86EFAC] dark:bg-emerald-500/15 dark:text-emerald-200 dark:border-emerald-400/30',
        pink:
          'bg-[#FBCFE8] text-[#831843] border-[#F9A8D4] dark:bg-pink-500/20 dark:text-pink-200 dark:border-pink-400/30',
        gold:
          'bg-amber-200/80 text-amber-950 border-amber-300 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/30',
        neutral:
          'bg-slate-200/75 text-slate-800 border-slate-300/80 dark:bg-white/10 dark:text-slate-200 dark:border-white/15',
      },
    },
    defaultVariants: {
      variant: 'violet',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
