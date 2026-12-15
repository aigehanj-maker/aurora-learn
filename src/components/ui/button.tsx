import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
  {
    variants: {
      variant: {
        aurora:
          'aurora-btn-primary text-white shadow-lg hover:-translate-y-0.5 active:translate-y-0',
        default:
          'bg-[var(--aurora-primary)] text-white hover:opacity-95 shadow-sm',
        glass:
          'aurora-glass text-[var(--aurora-text)] hover:border-[var(--aurora-border-strong)] hover:-translate-y-0.5',
        outline:
          'border border-[var(--aurora-border)] bg-transparent text-[var(--aurora-text)] hover:bg-violet-500/10 hover:border-violet-400/40',
        ghost:
          'text-[var(--aurora-text-secondary)] hover:bg-violet-500/10 hover:text-[var(--aurora-text)]',
        cyan:
          'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25',
        pink:
          'bg-pink-500/15 text-pink-700 dark:text-pink-300 border border-pink-500/30 hover:bg-pink-500/25',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 rounded-lg px-3 text-xs',
        lg: 'h-11 rounded-2xl px-6 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'
