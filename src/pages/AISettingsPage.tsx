import {
  Activity,
  BrainCircuit,
  Cpu,
  Lock,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from 'lucide-react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { PhaseNoticeBanner } from '@/components/shared/PhaseNoticeBanner'
import { NeuralCoreSvg } from '@/components/illustrations/AuroraIllustrations'
import { GlassCard, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Slider, Switch } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'
import type { AIProviderId } from '@/types/studio'

const PROVIDERS: Array<{
  id: AIProviderId
  name: string
  tagline: string
  badge: string
}> = [
  {
    id: 'none',
    name: 'Offline Preview (Default)',
    tagline: 'No external connections • Zero API key required',
    badge: 'Phase 01 Active',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    tagline: 'Multimodal reasoning & classroom synthesis (Phase 02+)',
    badge: 'Planned',
  },
  {
    id: 'openai',
    name: 'OpenAI Compatible',
    tagline: 'Structured tutoring & assessment workflows (Phase 02+)',
    badge: 'Planned',
  },
  {
    id: 'anthropic',
    name: 'Anthropic Claude',
    tagline: 'Deep long-context study analysis (Phase 02+)',
    badge: 'Planned',
  },
  {
    id: 'ollama',
    name: 'Local Ollama',
    tagline: 'Run private models on your own computer (Phase 02+)',
    badge: 'Local-First',
  },
  {
    id: 'custom',
    name: 'Custom Studio Endpoint',
    tagline: 'Self-hosted institutional gateway (Phase 02+)',
    badge: 'Enterprise',
  },
]

export function AISettingsPage() {
  const { aiSettings, updateAISettings, resetLocalWorkspace } = useStudio()

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="13"
        category="Intelligence Config"
        title="AI Integration Settings"
        subtitle="Select your preferred AI provider, configure model behavior, monitor usage, and control privacy—without requiring any API key in Phase 01."
      />

      <PhaseNoticeBanner
        title="No API Key Required • External AI Connections Disabled"
        description="You can explore and configure all AI Integration preferences safely here. Live network calls are intentionally disabled until Phase 02+."
      />

      {/* Connection Status Banner Card */}
      <GlassCard className="p-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <NeuralCoreSvg className="h-24 w-28 shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="pink">
                  <WifiOff className="h-3 w-3" />
                  <span>Disconnected (Phase 01 Preview)</span>
                </Badge>
                <Badge variant="mint">
                  <ShieldCheck className="h-3 w-3" />
                  <span>No API Key Stored</span>
                </Badge>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold">
                Connection Status: Local Offline Mode
              </h2>
              <p className="mt-1 text-sm text-[var(--aurora-text-secondary)]">
                Selected profile:{' '}
                <span className="font-semibold">
                  {PROVIDERS.find((p) => p.id === aiSettings.provider)?.name}
                </span>
              </p>
            </div>
          </div>

          <Button variant="outline" disabled title="External API test disabled in Phase 01">
            Test Connection (Phase 02+)
          </Button>
        </div>
      </GlassCard>

      {/* Provider Selection */}
      <GlassCard>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <CardTitle>Provider Selection</CardTitle>
            <CardDescription>
              Choose which AI ecosystem will power your studio in future phases
            </CardDescription>
          </div>
          <BrainCircuit className="h-5 w-5 text-violet-500" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROVIDERS.map((p) => {
            const selected = aiSettings.provider === p.id
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => updateAISettings({ provider: p.id })}
                className={cn(
                  'rounded-2xl border p-4 text-left transition-all cursor-pointer',
                  selected
                    ? 'border-cyan-400 bg-cyan-500/15 shadow-md'
                    : 'border-[var(--aurora-border)] bg-white/30 dark:bg-white/5 hover:border-violet-400/40',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold">{p.name}</span>
                  <Badge variant={selected ? 'cyan' : 'neutral'}>{p.badge}</Badge>
                </div>
                <p className="mt-2 text-xs text-[var(--aurora-text-muted)]">{p.tagline}</p>
              </button>
            )
          })}
        </div>
      </GlassCard>

      {/* Model Configuration & Automatic Generation */}
      <div className="grid gap-6 lg:grid-cols-12">
        <GlassCard className="space-y-5 lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Model Configuration</CardTitle>
              <CardDescription>Tune creativity, length, and study language</CardDescription>
            </div>
            <Cpu className="h-5 w-5 text-cyan-500" />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-medium">
              <span>Creativity (Temperature)</span>
              <span className="font-mono">{aiSettings.temperature.toFixed(1)}</span>
            </div>
            <Slider
              value={[aiSettings.temperature * 10]}
              onValueChange={([v]) => updateAISettings({ temperature: v / 10 })}
              min={0}
              max={10}
              step={1}
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-medium">
              <span>Max Response Length</span>
              <span className="font-mono">{aiSettings.maxTokens} tokens</span>
            </div>
            <Slider
              value={[aiSettings.maxTokens]}
              onValueChange={([v]) => updateAISettings({ maxTokens: v })}
              min={512}
              max={8192}
              step={512}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium">
              Preferred AI Output Language
            </label>
            <select
              value={aiSettings.outputLanguage}
              onChange={(e) =>
                updateAISettings({
                  outputLanguage: e.target.value as 'en' | 'si' | 'bilingual',
                })
              }
              className="h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-sm"
            >
              <option value="bilingual">Bilingual (English + සිංහල)</option>
              <option value="en">English Only</option>
              <option value="si">Sinhala (සිංහල) Only</option>
            </select>
          </div>
        </GlassCard>

        <GlassCard className="space-y-4 lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Automatic Generation Settings</CardTitle>
              <CardDescription>
                Queued rules that will run automatically on upload in Phase 02+
              </CardDescription>
            </div>
            <Sparkles className="h-5 w-5 text-pink-500" />
          </div>

          {(
            [
              {
                key: 'shortNotes',
                label: 'Auto-generate Short Notes',
                desc: 'Create concise revision sheets from new documents',
              },
              {
                key: 'flashcards',
                label: 'Auto-generate Flashcards',
                desc: 'Extract active-recall Q&A decks from chapters',
              },
              {
                key: 'practiceQuizzes',
                label: 'Auto-generate Practice Quizzes',
                desc: 'Build concept check questions automatically',
              },
              {
                key: 'visualDiagrams',
                label: 'Suggest Visual Diagrams',
                desc: 'Propose concept maps for Visual Learning Studio',
              },
            ] as const
          ).map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--aurora-border)] bg-white/30 dark:bg-white/5 p-3.5"
            >
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-[var(--aurora-text-muted)]">{item.desc}</p>
              </div>
              <Switch
                checked={aiSettings.autoGenerate[item.key]}
                onCheckedChange={(checked) =>
                  updateAISettings({
                    autoGenerate: {
                      ...aiSettings.autoGenerate,
                      [item.key]: checked,
                    },
                  })
                }
                aria-label={item.label}
              />
            </div>
          ))}
        </GlassCard>
      </div>

      {/* Usage Monitoring & Privacy Controls */}
      <div className="grid gap-6 lg:grid-cols-12">
        <GlassCard className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <CardTitle>Usage Monitoring</CardTitle>
              <CardDescription>Zero external calls in Phase 01</CardDescription>
            </div>
            <Activity className="h-5 w-5 text-cyan-500" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[var(--aurora-border)] bg-white/35 dark:bg-white/5 p-4">
              <p className="text-xs text-[var(--aurora-text-muted)]">API Requests</p>
              <p className="mt-1 font-display text-2xl font-bold">0</p>
            </div>
            <div className="rounded-2xl border border-[var(--aurora-border)] bg-white/35 dark:bg-white/5 p-4">
              <p className="text-xs text-[var(--aurora-text-muted)]">Tokens Used</p>
              <p className="mt-1 font-display text-2xl font-bold">0</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Privacy Controls</CardTitle>
              <CardDescription>Keep your study content private and safe</CardDescription>
            </div>
            <Lock className="h-5 w-5 text-emerald-500" />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[var(--aurora-border)] p-3.5">
            <div>
              <p className="text-sm font-medium">Local-First Workspace Mode</p>
              <p className="text-xs text-[var(--aurora-text-muted)]">
                Keep uploaded notes and metadata strictly on this device
              </p>
            </div>
            <Switch
              checked={aiSettings.privacy.localFirstOnly}
              onCheckedChange={(checked) =>
                updateAISettings({
                  privacy: { ...aiSettings.privacy, localFirstOnly: checked },
                })
              }
            />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[var(--aurora-border)] p-3.5">
            <div>
              <p className="text-sm font-medium">Redact Personal Identifiers</p>
              <p className="text-xs text-[var(--aurora-text-muted)]">
                Strip names or contact details before future AI requests
              </p>
            </div>
            <Switch
              checked={aiSettings.privacy.redactPersonalInfo}
              onCheckedChange={(checked) =>
                updateAISettings({
                  privacy: { ...aiSettings.privacy, redactPersonalInfo: checked },
                })
              }
            />
          </div>

          <div className="flex justify-end pt-1">
            <Button size="sm" variant="pink" onClick={resetLocalWorkspace}>
              Clear Local Studio Cache
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
