import { Eye, Moon, Palette, RotateCcw, Sparkles, Sun, Type } from 'lucide-react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'

export function AppSettingsPage() {
  const {
    appSettings,
    updateAppSettings,
    isReducedMotion,
    resetLocalWorkspace,
  } = useStudio()

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="14"
        category="Preferences & Accessibility"
        title="Application Settings"
        subtitle="Customize Aurora lighting, Dark & Light themes, reduced-motion accessibility, and bilingual typography."
        phaseLabel="Live Preferences Active"
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Theme & Aurora Intensity */}
        <GlassCard className="space-y-5 lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Theme & Aurora Lighting</CardTitle>
              <CardDescription>
                Switch between Deep Space Dark and Soft Pastel Light mode
              </CardDescription>
            </div>
            <Palette className="h-5 w-5 text-violet-500" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => updateAppSettings({ theme: 'dark' })}
              className={cn(
                'flex flex-col items-start gap-2 rounded-2xl border p-4 text-left cursor-pointer transition-all',
                appSettings.theme === 'dark'
                  ? 'border-cyan-400 bg-[#0B1020] text-white shadow-lg'
                  : 'border-[var(--aurora-border)] bg-white/30 dark:bg-white/5',
              )}
            >
              <Moon className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="font-display text-sm font-semibold">Aurora Dark</p>
                <p className="text-[11px] opacity-75">#0B1020 & #151B30</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => updateAppSettings({ theme: 'light' })}
              className={cn(
                'flex flex-col items-start gap-2 rounded-2xl border p-4 text-left cursor-pointer transition-all',
                appSettings.theme === 'light'
                  ? 'border-violet-500 bg-[#F8FAFC] text-slate-900 shadow-lg'
                  : 'border-[var(--aurora-border)] bg-white/30 dark:bg-white/5',
              )}
            >
              <Sun className="h-5 w-5 text-amber-500" />
              <div>
                <p className="font-display text-sm font-semibold">Pastel Light</p>
                <p className="text-[11px] opacity-75">#F8FAFC + Aurora Pastels</p>
              </div>
            </button>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium">Ambient Aurora Intensity</p>
            <div className="grid grid-cols-3 gap-2">
              {(['subtle', 'balanced', 'vivid'] as const).map((level) => (
                <Button
                  key={level}
                  size="sm"
                  variant={appSettings.auroraIntensity === level ? 'aurora' : 'glass'}
                  onClick={() => updateAppSettings({ auroraIntensity: level })}
                  className="capitalize"
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Accessibility & Motion */}
        <GlassCard className="space-y-5 lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Motion & Layout Accessibility</CardTitle>
              <CardDescription>
                Respects your operating system reduced-motion preference automatically
              </CardDescription>
            </div>
            <Eye className="h-5 w-5 text-cyan-500" />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium">Animation Preference</span>
              <Badge variant={isReducedMotion ? 'mint' : 'violet'}>
                {isReducedMotion ? 'Reduced Motion Active' : 'Full Aurora Motion'}
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'system', label: 'Match System' },
                  { id: 'always', label: 'Reduce Always' },
                  { id: 'never', label: 'Full Motion' },
                ] as const
              ).map((opt) => (
                <Button
                  key={opt.id}
                  size="sm"
                  variant={appSettings.motionPreference === opt.id ? 'aurora' : 'glass'}
                  onClick={() => updateAppSettings({ motionPreference: opt.id })}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[var(--aurora-border)] p-3.5">
            <div>
              <p className="text-sm font-medium">Compact Desktop Sidebar</p>
              <p className="text-xs text-[var(--aurora-text-muted)]">
                Collapse the left navigation rail to icon mode by default
              </p>
            </div>
            <Switch
              checked={appSettings.defaultSidebarCollapsed}
              onCheckedChange={(checked) =>
                updateAppSettings({ defaultSidebarCollapsed: checked })
              }
            />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[var(--aurora-border)] p-3.5">
            <div>
              <p className="text-sm font-medium">Reset Local Preview Data</p>
              <p className="text-xs text-[var(--aurora-text-muted)]">
                Restore the empty initial library across all 14 pages
              </p>
            </div>
            <Button size="sm" variant="pink" onClick={resetLocalWorkspace}>
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </Button>
          </div>
        </GlassCard>
      </div>

      {/* Typography & Design Token Showcase */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <CardTitle>Typography & Color System Preview</CardTitle>
            <CardDescription>
              Space Grotesk headings, Plus Jakarta Sans body, and Noto Sans Sinhala
            </CardDescription>
          </div>
          <Type className="h-5 w-5 text-pink-500" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--aurora-border)] bg-white/35 dark:bg-white/5 p-4">
            <Badge variant="violet">Space Grotesk</Badge>
            <p className="mt-3 font-display text-2xl font-bold">
              Aurora Learning Studio
            </p>
            <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">
              Used for crisp, geometric display headings and metrics.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--aurora-border)] bg-white/35 dark:bg-white/5 p-4">
            <Badge variant="cyan">Plus Jakarta Sans</Badge>
            <p className="mt-3 text-base font-medium">
              Clean, readable study paragraphs and interface labels.
            </p>
            <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">
              Optimized for long-form reading comfort across screens.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--aurora-border)] bg-white/35 dark:bg-white/5 p-4">
            <Badge variant="gold">Noto Sans Sinhala</Badge>
            <p className="mt-3 font-sinhala text-base font-semibold">
              ඔබේ ඉගෙනුම් ගමන නිර්මාණශීලීව ආරම්භ කරන්න
            </p>
            <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">
              Native Sinhala rendering with balanced line height.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--aurora-border)]">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span className="text-xs text-[var(--aurora-text-muted)]">
            Active Tokens:
          </span>
          <span className="inline-block h-4 w-4 rounded-full bg-[#0B1020] border border-white/30" title="#0B1020" />
          <span className="inline-block h-4 w-4 rounded-full bg-[#151B30] border border-white/30" title="#151B30" />
          <span className="inline-block h-4 w-4 rounded-full bg-[#7C3AED]" title="#7C3AED" />
          <span className="inline-block h-4 w-4 rounded-full bg-[#22D3EE]" title="#22D3EE" />
          <span className="inline-block h-4 w-4 rounded-full bg-[#EC4899]" title="#EC4899" />
          <span className="inline-block h-4 w-4 rounded-full bg-[#FBBF24]" title="#FBBF24" />
          <span className="inline-block h-4 w-4 rounded-full bg-[#DDD6FE]" title="#DDD6FE" />
          <span className="inline-block h-4 w-4 rounded-full bg-[#BAE6FE]" title="#BAE6FE" />
          <span className="inline-block h-4 w-4 rounded-full bg-[#BBF7D0]" title="#BBF7D0" />
          <span className="inline-block h-4 w-4 rounded-full bg-[#FBCFE8]" title="#FBCFE8" />
        </div>
      </GlassCard>
    </div>
  )
}
