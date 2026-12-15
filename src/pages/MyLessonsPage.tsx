import { useState } from 'react'
import { BookOpen, FolderPlus, GraduationCap, Plus, Search, Trash2 } from 'lucide-react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { EmptyStudioState } from '@/components/shared/EmptyStudioState'
import { FloatingBookOrbSvg } from '@/components/illustrations/AuroraIllustrations'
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
import type { AccentTone } from '@/types/studio'

export function MyLessonsPage() {
  const { subjects, chapters, addSubject, removeSubject, addChapter, setActivePage } =
    useStudio()

  const [query, setQuery] = useState('')
  const [subjectDialogOpen, setSubjectDialogOpen] = useState(false)
  const [chapterSubjectId, setChapterSubjectId] = useState<string | null>(null)

  const [subjTitle, setSubjTitle] = useState('')
  const [subjSubtitle, setSubjSubtitle] = useState('')
  const [subjLang, setSubjLang] = useState<'en' | 'si' | 'bilingual'>('bilingual')
  const [subjAccent, setSubjAccent] = useState<AccentTone>('violet')

  const [chapTitle, setChapTitle] = useState('')
  const [chapSummary, setChapSummary] = useState('')

  const filteredSubjects = subjects.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.subtitle.toLowerCase().includes(query.toLowerCase()),
  )

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!subjTitle.trim()) return
    addSubject({
      title: subjTitle,
      subtitle: subjSubtitle || 'Dynamic subject path',
      language: subjLang,
      accent: subjAccent,
    })
    setSubjTitle('')
    setSubjSubtitle('')
    setSubjectDialogOpen(false)
  }

  const handleAddChapter = (e: React.FormEvent) => {
    e.preventDefault()
    if (!chapterSubjectId || !chapTitle.trim()) return
    addChapter({
      subjectId: chapterSubjectId,
      title: chapTitle,
      summary: chapSummary || 'Dynamic lesson chapter',
    })
    setChapTitle('')
    setChapSummary('')
    setChapterSubjectId(null)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="02"
        category="Dynamic Curriculum"
        title="My Lessons"
        subtitle="Organize your own subjects and chapters dynamically. Nothing is preloaded—every learning path starts fresh with your content."
        actions={
          <Dialog open={subjectDialogOpen} onOpenChange={setSubjectDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="aurora">
                <Plus className="h-4 w-4" />
                <span>Create Subject</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Dynamic Subject</DialogTitle>
                <DialogDescription>
                  Create a subject container to group your chapters and lessons.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddSubject} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Title</label>
                  <Input
                    value={subjTitle}
                    onChange={(e) => setSubjTitle(e.target.value)}
                    placeholder="Enter subject title..."
                    required
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Description</label>
                  <Input
                    value={subjSubtitle}
                    onChange={(e) => setSubjSubtitle(e.target.value)}
                    placeholder="Optional short overview"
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
                    <label className="mb-1.5 block text-xs font-medium">Accent</label>
                    <select
                      value={subjAccent}
                      onChange={(e) => setSubjAccent(e.target.value as AccentTone)}
                      className="h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-sm"
                    >
                      <option value="violet">Violet</option>
                      <option value="cyan">Cyan</option>
                      <option value="pink">Pink</option>
                      <option value="gold">Gold</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setSubjectDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="aurora">
                    Save Subject
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      {/* Search bar */}
      <GlassCard className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--aurora-text-muted)]" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter your dynamic subjects..."
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--aurora-text-muted)]">
            <Badge variant="violet">{subjects.length} Subjects</Badge>
            <Badge variant="cyan">{chapters.length} Chapters</Badge>
          </div>
        </div>
      </GlassCard>

      {subjects.length === 0 ? (
        <EmptyStudioState
          illustration={<FloatingBookOrbSvg className="h-36 w-48" />}
          title="No Subjects or Chapters Yet"
          description="Aurora Learn starts with an empty library so you can structure your own learning journey. Create a subject or open Content Studio to import your materials."
          action={
            <Button variant="aurora" onClick={() => setSubjectDialogOpen(true)}>
              <Plus className="h-4 w-4" />
              <span>Create First Subject</span>
            </Button>
          }
          secondaryAction={
            <Button variant="glass" onClick={() => setActivePage('content-studio')}>
              <FolderPlus className="h-4 w-4" />
              <span>Go to Content Studio</span>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredSubjects.map((subject) => {
            const subjectChapters = chapters.filter((c) => c.subjectId === subject.id)
            return (
              <GlassCard key={subject.id} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/25 to-cyan-500/20 text-violet-600 dark:text-cyan-300">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle>{subject.title}</CardTitle>
                        <CardDescription>{subject.subtitle}</CardDescription>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeSubject(subject.id)}
                      className="rounded-xl p-2 text-[var(--aurora-text-muted)] hover:bg-pink-500/15 hover:text-pink-500 cursor-pointer"
                      aria-label={`Remove ${subject.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 space-y-2">
                    {subjectChapters.length === 0 ? (
                      <p className="rounded-xl border border-dashed border-[var(--aurora-border)] p-3 text-xs text-[var(--aurora-text-muted)]">
                        No chapters added to this subject yet.
                      </p>
                    ) : (
                      subjectChapters.map((ch) => (
                        <div
                          key={ch.id}
                          className="flex items-center justify-between rounded-xl border border-[var(--aurora-border)] bg-white/35 dark:bg-white/5 px-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">
                              <span className="mr-2 font-mono text-xs text-cyan-500">
                                0{ch.order}
                              </span>
                              {ch.title}
                            </p>
                            <p className="text-xs text-[var(--aurora-text-muted)] truncate">
                              {ch.summary}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setActivePage('classroom')}
                          >
                            <GraduationCap className="h-4 w-4" />
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--aurora-border)]">
                  <Badge variant="neutral">{subject.language.toUpperCase()}</Badge>
                  <Button
                    size="sm"
                    variant="glass"
                    onClick={() => setChapterSubjectId(subject.id)}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Chapter</span>
                  </Button>
                </div>
              </GlassCard>
            )
          })}
        </div>
      )}

      {/* Add Chapter Dialog */}
      <Dialog
        open={Boolean(chapterSubjectId)}
        onOpenChange={(open) => !open && setChapterSubjectId(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Dynamic Chapter</DialogTitle>
            <DialogDescription>
              Create a chapter inside your selected subject.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddChapter} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium">Chapter Title</label>
              <Input
                value={chapTitle}
                onChange={(e) => setChapTitle(e.target.value)}
                placeholder="Enter chapter title..."
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium">Summary</label>
              <Input
                value={chapSummary}
                onChange={(e) => setChapSummary(e.target.value)}
                placeholder="Key concept or focus"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setChapterSubjectId(null)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="aurora">
                Add Chapter
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
