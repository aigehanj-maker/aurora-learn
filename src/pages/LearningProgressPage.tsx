import { Award, BookOpen, CheckCircle2, Flame, TrendingUp } from 'lucide-react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { PhaseNoticeBanner } from '@/components/shared/PhaseNoticeBanner'
import { GlassCard, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/primitives'
import { Button } from '@/components/ui/button'

export function LearningProgressPage() {
  const { subjects, chapters, documents, notes, flashcardDecks, setActivePage } =
    useStudio()

  const metrics = [
    {
      label: 'Study Streak',
      value: '0 days',
      note: 'Starts when sessions are tracked',
      icon: Flame,
      tone: 'pink' as const,
    },
    {
      label: 'Published Lessons',
      value: `${documents.filter((d) => d.published).length}`,
      note: `Out of ${documents.length} staged files`,
      icon: CheckCircle2,
      tone: 'mint' as const,
    },
    {
      label: 'Active Subjects',
      value: `${subjects.length}`,
      note: `${chapters.length} chapters organized`,
      icon: BookOpen,
      tone: 'cyan' as const,
    },
    {
      label: 'Recall Assets',
      value: `${notes.length + flashcardDecks.length}`,
      note: `${notes.length} notes · ${flashcardDecks.length} decks`,
      icon: Award,
      tone: 'gold' as const,
    },
  ]

  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="11"
        category="Analytics & Mastery"
        title="Learning Progress"
        subtitle="Honest, real-time studio metrics derived directly from your dynamic library—no synthetic numbers or mock streaks."
      />

      <PhaseNoticeBanner
        title="Live Telemetry Begins at Zero"
        description="All progress bars and counters reflect your real workspace state (currently empty or based only on items you created in this session)."
      />

      {/* Metric Bento Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => {
          const Icon = m.icon
          return (
            <GlassCard key={m.label}>
              <div className="flex items-center justify-between">
                <Badge variant={m.tone}>{m.label}</Badge>
                <Icon className="h-4 w-4 text-[var(--aurora-text-muted)]" />
              </div>
              <p className="mt-4 font-display text-3xl font-bold">{m.value}</p>
              <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">{m.note}</p>
            </GlassCard>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Weekly Activity Skeleton Chart */}
        <GlassCard className="lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <CardTitle>Weekly Study Activity</CardTitle>
              <CardDescription>Minutes logged across your studio</CardDescription>
            </div>
            <TrendingUp className="h-5 w-5 text-cyan-500" />
          </div>
          <div className="flex h-48 items-end justify-between gap-3 rounded-2xl border border-dashed border-[var(--aurora-border)] bg-white/30 dark:bg-white/5 px-6 py-5">
            {weekdays.map((day) => (
              <div key={day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-28 w-full items-end justify-center">
                  <div className="h-2 w-full max-w-[32px] rounded-full bg-slate-300/60 dark:bg-white/10" />
                </div>
                <span className="text-xs font-medium text-[var(--aurora-text-muted)]">
                  {day}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--aurora-text-muted)]">
            0 minutes recorded in Phase 01 preview. Study time tracking activates in Phase 02+.
          </p>
        </GlassCard>

        {/* Subject Mastery Breakdown */}
        <GlassCard className="lg:col-span-5">
          <CardTitle>Subject Mastery Breakdown</CardTitle>
          <CardDescription>Dynamically mirrors subjects you create</CardDescription>

          {subjects.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-[var(--aurora-border)] p-6 text-center">
              <p className="text-sm font-semibold">No subjects tracked yet</p>
              <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">
                Add subjects in My Lessons or Content Studio to track mastery per topic.
              </p>
              <Button
                size="sm"
                variant="aurora"
                className="mt-4"
                onClick={() => setActivePage('lessons')}
              >
                Create Subject
              </Button>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {subjects.map((subj) => (
                <div key={subj.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span>{subj.title}</span>
                    <span className="font-mono">0%</span>
                  </div>
                  <Progress value={0} />
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  )
}
