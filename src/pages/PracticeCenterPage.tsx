import { useState } from 'react'
import { Compass, Plus, Sparkles } from 'lucide-react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { PhaseNoticeBanner } from '@/components/shared/PhaseNoticeBanner'
import { EmptyStudioState } from '@/components/shared/EmptyStudioState'
import { CompassTargetSvg } from '@/components/illustrations/AuroraIllustrations'
import { GlassCard, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/primitives'
import type { PracticeSet } from '@/types/studio'

export function PracticeCenterPage() {
  const { practiceSets, subjects, addPracticeSet } = useStudio()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [subjectId, setSubjectId] = useState('')
  const [questionCount, setQuestionCount] = useState(10)
  const [mode, setMode] = useState<PracticeSet['mode']>('conceptual')

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    addPracticeSet({
      title,
      subjectId: subjectId || null,
      questionCount,
      mode,
    })
    setTitle('')
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="09"
        category="Skill Mastery"
        title="Practice Center"
        subtitle="Configure recall drills, conceptual check-ins, and timed practice sets tailored to your own materials."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="aurora">
                <Plus className="h-4 w-4" />
                <span>New Practice Blueprint</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Practice Blueprint</DialogTitle>
                <DialogDescription>
                  Define a practice set structure ready for Phase 02+ AI question generation.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Title</label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Practice session name..."
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Mode</label>
                    <select
                      value={mode}
                      onChange={(e) => setMode(e.target.value as PracticeSet['mode'])}
                      className="h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-sm"
                    >
                      <option value="recall">Active Recall</option>
                      <option value="conceptual">Conceptual</option>
                      <option value="timed">Timed Drill</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Question Target</label>
                    <Input
                      type="number"
                      min={1}
                      max={100}
                      value={questionCount}
                      onChange={(e) => setQuestionCount(Number(e.target.value) || 10)}
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Subject</label>
                  <select
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-sm"
                  >
                    <option value="">General</option>
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="aurora">
                    Save Blueprint
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <PhaseNoticeBanner
        title="Adaptive AI Question Generation is Disabled in Phase 01"
        description="Blueprints created here are saved locally as UI structures. Live question generation and instant AI feedback connect in Phase 02+."
      />

      {/* Practice Mode Selector Preview Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: 'Active Recall Drill',
            desc: 'Short-answer prompts built around key definitions and terms.',
            badge: 'Memory',
          },
          {
            title: 'Conceptual Deep-Dive',
            desc: 'Why & how reasoning scenarios linked to your uploaded chapters.',
            badge: 'Reasoning',
          },
          {
            title: 'Timed Sprint',
            desc: 'Focused pace training with instant session summary.',
            badge: 'Speed',
          },
        ].map((card) => (
          <GlassCard key={card.title} interactive>
            <div className="flex items-center justify-between">
              <Badge variant="cyan">{card.badge}</Badge>
              <Sparkles className="h-4 w-4 text-violet-500" />
            </div>
            <CardTitle className="mt-3">{card.title}</CardTitle>
            <CardDescription className="mt-1">{card.desc}</CardDescription>
          </GlassCard>
        ))}
      </div>

      {practiceSets.length === 0 ? (
        <EmptyStudioState
          illustration={<CompassTargetSvg className="h-36 w-48" />}
          title="No Practice Sets Created Yet"
          description="Create a practice blueprint above to plan your drills. Automated question generation from your documents arrives in Phase 02+."
          action={
            <Button variant="aurora" onClick={() => setOpen(true)}>
              <Compass className="h-4 w-4" />
              <span>Create Practice Blueprint</span>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {practiceSets.map((set) => (
            <GlassCard key={set.id}>
              <div className="flex items-center justify-between">
                <Badge variant="violet">{set.mode}</Badge>
                <span className="font-mono text-xs">{set.questionCount} Qs</span>
              </div>
              <CardTitle className="mt-3">{set.title}</CardTitle>
              <CardDescription className="mt-1">
                Awaiting Phase 02+ question engine
              </CardDescription>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  )
}
