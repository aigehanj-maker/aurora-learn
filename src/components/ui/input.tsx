import * as React from 'react'
import { cn } from '@/lib/utils'

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'flex h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/60 dark:bg-[#0B1020]/60 px-3.5 py-2 text-sm text-[var(--aurora-text)] placeholder:text-[var(--aurora-text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
      className,
    )}
    {...props}
  />
))
Input.displayName = 'Input'

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-[100px] w-full rounded-2xl border border-[var(--aurora-border)] bg-white/60 dark:bg-[#0B1020]/60 px-3.5 py-2.5 text-sm text-[var(--aurora-text)] placeholder:text-[var(--aurora-text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
      className,
    )}
    {...props}
  />
))
Textarea.displayName = 'Textarea'
