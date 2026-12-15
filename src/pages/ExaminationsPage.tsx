import { useState } from 'react'
import { Calendar, ClipboardCheck, Clock, Plus } from 'lucide-react'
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

export function ExaminationsPage() {
  const { exams, subjects, addExam } = useStudio()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [subjectId, setSubjectId] = useState('')
  const [durationMinutes, setDurationMinutes] = useState(60)
  const [totalMarks, setTotalMarks] = useState(100)
  const [scheduledDate, setScheduledDate] = useState('')

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    addExam({
      title,
      subjectId: subjectId || null,
      durationMinutes,
      totalMarks,
      scheduledDate: scheduledDate || 'Unscheduled',
    })
    setTitle('')
    setScheduledDate('')
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="10"
        category="Structured Assessment"
        title="Examinations"
        subtitle="Design timed mock exam blueprints, mark allocations, and evaluation schedules."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="aurora">
                <Plus className="h-4 w-4" />
                <span>Create Exam Paper</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Exam Blueprint</DialogTitle>
                <DialogDescription>
                  Create a local assessment outline ready for future AI grading.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Exam Title</label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Mock paper title..."
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">
                      Duration (min)
                    </label>
                    <Input
                      type="number"
                      min={5}
                      max={300}
                      value={durationMinutes}
                      onChange={(e) => setDurationMinutes(Number(e.target.value) || 60)}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Total Marks</label>
                    <Input
                      type="number"
                      min={10}
                      max={500}
                      value={totalMarks}
                      onChange={(e) => setTotalMarks(Number(e.target.value) || 100)}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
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
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Target Date</label>
                    <Input
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="aurora">
                    Create Blueprint
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <PhaseNoticeBanner
        title="Automated Exam Evaluation Connects in Phase 02+"
        description="Phase 01 provides the exam planning and blueprint interface without preloaded exam papers or simulated grading."
      />

      {exams.length === 0 ? (
        <EmptyStudioState
          illustration={<CompassTargetSvg className="h-36 w-48" />}
          title="No Examinations Scheduled"
          description="Your examination planner is clean. Create a custom mock assessment blueprint whenever you are ready."
          action={
            <Button variant="aurora" onClick={() => setOpen(true)}>
              <ClipboardCheck className="h-4 w-4" />
              <span>Create First Exam Blueprint</span>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <GlassCard key={exam.id} interactive>
              <div className="flex items-center justify-between">
                <Badge variant="gold">{exam.status.toUpperCase()}</Badge>
                <span className="font-mono text-xs">{exam.totalMarks} marks</span>
              </div>
              <CardTitle className="mt-3">{exam.title}</CardTitle>
              <CardDescription className="mt-2 flex flex-wrap gap-3 text-xs">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {exam.durationMinutes} min
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> {exam.scheduledDate}
                </span>
              </CardDescription>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  )
}
