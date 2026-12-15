import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  FolderKanban,
  GraduationCap,
  Layers,
  Palette,
  PenTool,
  Plus,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { motion } from 'motion/react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { PhaseNoticeBanner } from '@/components/shared/PhaseNoticeBanner'
import { GlassCard, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Progress,
} from '@/components/ui/primitives'
import { Input } from '@/components/ui/input'
import {
  FloatingBookOrbSvg,
  HeroAuroraStudioSvg,
  VisualPrismStudioSvg,
} from '@/components/illustrations/AuroraIllustrations'
import type { AccentTone } from '@/types/studio'

const ACCENT_STYLES: Record<AccentTone, string> = {
  violet: 'from-violet-500/25 to-purple-500/10 border-violet-400/35',
  cyan: 'from-cyan-500/25 to-sky-500/10 border-cyan-400/35',
  pink: 'from-pink-500/25 to-rose-500/10 border-pink-400/35',
  gold: 'from-amber-400/25 to-yellow-500/10 border-amber-400/35',
}

export function HomeDashboardPage() {
  const {
    subjects,
    chapters,
    documents,
    learningSpaces,
    visualResources,
    addSubject,
    addLearningSpace,
    setActivePage,
    isReducedMotion,
  } = useStudio()

  const [subjectOpen, setSubjectOpen] = useState(false)
  const [subjTitle, setSubjTitle] = useState('')
  const [subjSubtitle, setSubjSubtitle] = useState('')
  const [subjAccent, setSubjAccent] = useState<AccentTone>('violet')
  const [subjLang, setSubjLang] = useState<'en' | 'si' | 'bilingual'>('bilingual')

  const [spaceOpen, setSpaceOpen] = useState(false)
  const [spaceName, setSpaceName] = useState('')
  const [spaceGoal, setSpaceGoal] = useState('')
  const [spaceAccent, setSpaceAccent] = useState<AccentTone>('cyan')

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!subjTitle.trim()) return
    addSubject({
      title: subjTitle,
      subtitle: subjSubtitle || 'Custom dynamic subject',
      accent: subjAccent,
      language: subjLang,
    })
    setSubjTitle('')
    setSubjSubtitle('')
    setSubjectOpen(false)
  }

  const handleCreateSpace = (e: React.FormEvent) => {
    e.preventDefault()
    if (!spaceName.trim()) return
    addLearningSpace({
      name: spaceName,
      goal: spaceGoal || 'Focused personal study space',
      accent: spaceAccent,
    })
    setSpaceName('')
    setSpaceGoal('')
    setSpaceOpen(false)
  }

  const quickActions = [
    {
      id: 'classroom' as const,
      title: 'AI Classroom',
      desc: 'Stage, whiteboard & waveform UI',
      icon: GraduationCap,
      badge: 'Preview',
    },
    {
      id: 'whiteboard' as const,
      title: 'Smart Whiteboard',
      desc: 'Draw, sketch & annotate freely',
      icon: PenTool,
      badge: 'Interactive',
    },
    {
      id: 'content-studio' as const,
      title: 'Content Studio',
      desc: 'Upload docs & organize chapters',
      icon: FolderKanban,
      badge: 'Dynamic',
    },
    {
      id: 'flashcards' as const,
      title: 'Flashcards',
      desc: 'Active recall flip decks',
      icon: Layers,
      badge: 'Empty',
    },
    {
      id: 'visual-studio' as const,
      title: 'Visual Studio',
      desc: 'Diagrams & concept maps',
      icon: Palette,
      badge: 'Gallery',
    },
    {
      id: 'ai-settings' as const,
      title: 'AI Integration',
      desc: 'Offline config & privacy',
      icon: BrainCircuit,
      badge: 'Offline',
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="01"
        category="Studio Overview"
        title="Home Dashboard"
        subtitle="Your creative AI learning studio. Start with a clean slate and build your dynamic subjects, lessons, and visual knowledge spaces."
        actions={
          <Button variant="aurora" onClick={() => setActivePage('content-studio')}>
            <Plus className="h-4 w-4" />
            <span>Add Content</span>
          </Button>
        }
      />

      <PhaseNoticeBanner
        title="Phase 01 — Artistic UI Foundation (Empty Library & Offline Preview)"
        description="No subjects, grades, or AI services are hardcoded. Everything you add here lives dynamically in your browser preview while AI connections wait for Phase 02+."
      />

      {/* Artistic Illustrated Hero Banner */}
      <motion.section
        initial={isReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <GlassCard className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-cyan-400/15 blur-3xl" />

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="violet">
                  <Sparkles className="h-3 w-3" />
                  <span>Aurora Glassmorphism Studio</span>
                </Badge>
                <Badge variant="gold" className="font-sinhala">
                  ආයුබෝවන් • Bilingual Ready
                </Badge>
              </div>

              <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Design Your Own{' '}
                <span className="aurora-gradient-text">Living Knowledge Studio</span>
              </h2>

              <p className="max-w-xl text-sm leading-relaxed text-[var(--aurora-text-secondary)] sm:text-base">
                Organize study materials, sketch concepts on the Smart Whiteboard, and explore the AI Classroom stage. Your library starts completely blank so every subject and chapter belongs to you.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button variant="aurora" size="lg" onClick={() => setActivePage('content-studio')}>
                  <FolderKanban className="h-4 w-4" />
                  <span>Open Content Studio</span>
                </Button>
                <Button variant="glass" size="lg" onClick={() => setActivePage('classroom')}>
                  <GraduationCap className="h-4 w-4" />
                  <span>Preview AI Classroom</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroAuroraStudioSvg className="mx-auto max-h-[290px] w-full drop-shadow-2xl" />
            </div>
          </div>
        </GlassCard>
      </motion.section>

      {/* Bento Grid: Quick Actions + Progress Overview */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Quick Actions */}
        <GlassCard className="lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Jump straight into any studio workspace</CardDescription>
            </div>
            <Badge variant="cyan">14 Modules Ready</Badge>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => setActivePage(action.id)}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--aurora-border)] bg-white/40 dark:bg-white/5 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-violet-400/50 cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-700 dark:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant="neutral" className="text-[10px]">
                      {action.badge}
                    </Badge>
                  </div>
                  <div className="mt-4">
                    <p className="font-display text-sm font-semibold text-[var(--aurora-text)] flex items-center gap-1">
                      <span>{action.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--aurora-text-muted)]">
                      {action.desc}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </GlassCard>

        {/* Progress Overview */}
        <GlassCard className="flex flex-col justify-between lg:col-span-4">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <CardTitle>Progress Overview</CardTitle>
                <CardDescription>Live workspace telemetry</CardDescription>
              </div>
              <TrendingUp className="h-5 w-5 text-cyan-500" />
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--aurora-border)] bg-white/40 dark:bg-white/5 p-4">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span>Overall Studio Mastery</span>
                  <span className="font-mono">0%</span>
                </div>
                <Progress value={0} className="mt-2.5" />
                <p className="mt-2 text-[11px] text-[var(--aurora-text-muted)]">
                  Telemetry populates once lessons and practice sets are completed.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[var(--aurora-border)] bg-white/35 dark:bg-white/5 p-3">
                  <p className="text-xs text-[var(--aurora-text-muted)]">Subjects</p>
                  <p className="mt-1 font-display text-2xl font-bold">{subjects.length}</p>
                </div>
                <div className="rounded-2xl border border-[var(--aurora-border)] bg-white/35 dark:bg-white/5 p-3">
                  <p className="text-xs text-[var(--aurora-text-muted)]">Documents</p>
                  <p className="mt-1 font-display text-2xl font-bold">{documents.length}</p>
                </div>
              </div>
            </div>
          </div>

          <Button
            variant="outline"
            className="mt-4 w-full"
            onClick={() => setActivePage('progress')}
          >
            View Learning Progress
          </Button>
        </GlassCard>
      </div>

      {/* Dynamic Subject Cards & Learning Spaces */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Dynamic Subject Cards */}
        <GlassCard className="lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle>Dynamic Subject Cards</CardTitle>
              <CardDescription>
                Create custom subjects — zero hardcoded curriculum
              </CardDescription>
            </div>
            <Dialog open={subjectOpen} onOpenChange={setSubjectOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="aurora">
                  <Plus className="h-4 w-4" />
                  <span>New Subject</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Dynamic Subject</DialogTitle>
                  <DialogDescription>
                    Add any subject you want to study. It appears instantly across your studio.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateSubject} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Subject Title</label>
                    <Input
                      value={subjTitle}
                      onChange={(e) => setSubjTitle(e.target.value)}
                      placeholder="Enter any subject name..."
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Short Description</label>
                    <Input
                      value={subjSubtitle}
                      onChange={(e) => setSubjSubtitle(e.target.value)}
                      placeholder="Focus area or goal"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium">Language</label>
                      <select
                        value={subjLang}
                        onChange={(e) =>
                          setSubjLang(e.target.value as 'en' | 'si' | 'bilingual')
                        }
                        className="h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-sm"
                      >
                        <option value="bilingual">English + සිංහල</option>
                        <option value="en">English</option>
                        <option value="si">සිංහල</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium">Aurora Accent</label>
                      <select
                        value={subjAccent}
                        onChange={(e) => setSubjAccent(e.target.value as AccentTone)}
                        className="h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-sm"
                      >
                        <option value="violet">Aurora Violet</option>
                        <option value="cyan">Cyan Glow</option>
                        <option value="pink">Aurora Pink</option>
                        <option value="gold">Solar Gold</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setSubjectOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" variant="aurora">
                      Create Subject
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {subjects.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-[var(--aurora-border)] p-6 text-center">
              <FloatingBookOrbSvg className="h-28 w-36" />
              <p className="mt-2 font-display text-base font-semibold">
                Your subject library is empty
              </p>
              <p className="mt-1 max-w-md text-xs text-[var(--aurora-text-muted)]">
                Create your first custom subject above or upload materials in Content Studio to populate dynamic cards here.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {subjects.map((subject) => {
                const count = chapters.filter((c) => c.subjectId === subject.id).length
                return (
                  <div
                    key={subject.id}
                    className={`rounded-2xl border bg-gradient-to-br p-4 ${ACCENT_STYLES[subject.accent]}`}
                  >
                    <div className="flex items-start justify-between">
                      <BookOpen className="h-5 w-5" />
                      <Badge variant="neutral">{count} chapters</Badge>
                    </div>
                    <h4 className="mt-3 font-display text-base font-semibold">
                      {subject.title}
                    </h4>
                    <p className="mt-1 text-xs text-[var(--aurora-text-secondary)]">
                      {subject.subtitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActivePage('lessons')}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 dark:text-cyan-300 cursor-pointer"
                    >
                      <span>Open in My Lessons</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </GlassCard>

        {/* Learning Spaces */}
        <GlassCard className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <CardTitle>Learning Spaces</CardTitle>
              <CardDescription>Dedicated focus environments</CardDescription>
            </div>
            <Dialog open={spaceOpen} onOpenChange={setSpaceOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="glass">
                  <Plus className="h-4 w-4" />
                  <span>New Space</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Learning Space</DialogTitle>
                  <DialogDescription>
                    Group your notes, visual boards, and goals in a custom space.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateSpace} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Space Name</label>
                    <Input
                      value={spaceName}
                      onChange={(e) => setSpaceName(e.target.value)}
                      placeholder="e.g. Evening Focus Studio"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Study Goal</label>
                    <Input
                      value={spaceGoal}
                      onChange={(e) => setSpaceGoal(e.target.value)}
                      placeholder="What are you exploring here?"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Accent Theme</label>
                    <select
                      value={spaceAccent}
                      onChange={(e) => setSpaceAccent(e.target.value as AccentTone)}
                      className="h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-sm"
                    >
                      <option value="cyan">Cyan Glow</option>
                      <option value="violet">Aurora Violet</option>
                      <option value="pink">Aurora Pink</option>
                      <option value="gold">Solar Gold</option>
                    </select>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="ghost" onClick={() => setSpaceOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="aurora">
                      Create Space
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {learningSpaces.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--aurora-border)] p-6 text-center">
              <p className="font-display text-sm font-semibold">No learning spaces yet</p>
              <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">
                Create a Learning Space to organize focused study sessions around your goals.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {learningSpaces.map((space) => (
                <div
                  key={space.id}
                  className={`rounded-2xl border bg-gradient-to-r p-3.5 ${ACCENT_STYLES[space.accent]}`}
                >
                  <p className="font-display text-sm font-semibold">{space.name}</p>
                  <p className="text-xs text-[var(--aurora-text-secondary)]">{space.goal}</p>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      {/* Continue Learning, Recent Lessons, Visual Resource Gallery */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Continue Learning */}
        <GlassCard>
          <div className="mb-3 flex items-center justify-between">
            <CardTitle>Continue Learning</CardTitle>
            <Badge variant="violet">Session History</Badge>
          </div>
          {chapters.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--aurora-border)] p-5 text-center">
              <p className="text-sm font-medium">No active lesson session</p>
              <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">
                Once you add chapters or launch a study session, your resume card appears here.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => setActivePage('lessons')}
              >
                Explore My Lessons
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              {chapters.slice(0, 3).map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActivePage('classroom')}
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--aurora-border)] p-3 text-left hover:border-cyan-400/40 cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold">{ch.title}</p>
                    <p className="text-xs text-[var(--aurora-text-muted)]">{ch.summary}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-cyan-500" />
                </button>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Recent Lessons */}
        <GlassCard>
          <div className="mb-3 flex items-center justify-between">
            <CardTitle>Recent Lessons</CardTitle>
            <Badge variant="cyan">Dynamic Feed</Badge>
          </div>
          {documents.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--aurora-border)] p-5 text-center">
              <p className="text-sm font-medium">No recent lessons recorded</p>
              <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">
                Stage lesson documents in Content Studio to see recent items here.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => setActivePage('content-studio')}
              >
                Upload Lesson Material
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              {documents.slice(0, 3).map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-xl border border-[var(--aurora-border)] p-3"
                >
                  <p className="text-sm font-semibold truncate">{doc.title}</p>
                  <p className="text-xs text-[var(--aurora-text-muted)]">
                    {doc.published ? 'Published' : 'Draft'} • {doc.fileName}
                  </p>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Visual Resource Gallery */}
        <GlassCard className="md:col-span-2 lg:col-span-1">
          <div className="mb-3 flex items-center justify-between">
            <CardTitle>Visual Resource Gallery</CardTitle>
            <Badge variant="pink">Diagrams & 3D</Badge>
          </div>
          {visualResources.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-[var(--aurora-border)] p-4 text-center">
              <VisualPrismStudioSvg className="h-24 w-32" />
              <p className="mt-1 text-sm font-medium">Gallery awaiting visuals</p>
              <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">
                Create diagrams or concept maps in Visual Learning Studio.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => setActivePage('visual-studio')}
              >
                Open Visual Studio
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              {visualResources.slice(0, 3).map((res) => (
                <div
                  key={res.id}
                  className="rounded-xl border border-[var(--aurora-border)] p-3"
                >
                  <p className="text-sm font-semibold">{res.title}</p>
                  <p className="text-xs text-[var(--aurora-text-muted)]">{res.category}</p>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  )
}
