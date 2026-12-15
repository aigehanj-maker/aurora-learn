import { AlertCircle } from 'lucide-react'

interface PhaseNoticeBannerProps {
  title: string
  description: string
  tone?: 'info' | 'warning'
}

export function PhaseNoticeBanner({
  title,
  description,
  tone = 'info',
}: PhaseNoticeBannerProps) {
  const toneClasses =
    tone === 'warning'
      ? 'border-amber-400/40 bg-amber-100/70 text-amber-950 dark:bg-amber-500/10 dark:text-amber-100'
      : 'border-cyan-400/35 bg-[#BAE6FE]/45 text-slate-900 dark:bg-cyan-500/10 dark:text-cyan-100'

  return (
    <div
      role="status"
      className={`mb-6 flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm backdrop-blur-md ${toneClasses}`}
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-300" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 text-xs opacity-90 sm:text-sm">{description}</p>
      </div>
    </div>
  )
}
