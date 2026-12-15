import { useState } from 'react'
import { FileText, Plus } from 'lucide-react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { EmptyStudioState } from '@/components/shared/EmptyStudioState'
import { FloatingBookOrbSvg } from '@/components/illustrations/AuroraIllustrations'
import { GlassCard, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input, Textarea } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/primitives'

export function ShortNotesPage() {
  const { notes, subjects, addShortNote } = useStudio()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [subjectId, setSubjectId] = useState('')
  const [language, setLanguage] = useState<'en' | 'si' | 'bilingual'>('bilingual')
  const [body, setBody] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return
    addShortNote({
      title,
      subjectId: subjectId || null,
      language,
      body,
    })
    setTitle('')
    setBody('')
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="07"
        category="Rapid Revision"
        title="Short Notes"
        subtitle="Crisp, bilingual-friendly revision cards with full Noto Sans Sinhala and English typography support."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="aurora">
                <Plus className="h-4 w-4" />
                <span>Write Short Note</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Short Note</DialogTitle>
                <DialogDescription>
                  Capture key takeaways in English, සිංහල, or both.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Note Title</label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Summary heading..."
                    required
                  />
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
                    <label className="mb-1.5 block text-xs font-medium">Language</label>
                    <select
                      value={language}
                      onChange={(e) =>
                        setLanguage(e.target.value as 'en' | 'si' | 'bilingual')
                      }
                      className="h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-sm"
                    >
                      <option value="bilingual">Bilingual</option>
                      <option value="en">English</option>
                      <option value="si">සිංහල</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Content</label>
                  <Textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Write concise bullet points or Sinhala/English notes..."
                    className="font-sinhala"
                    required
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="aurora">
                    Save Note
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      {notes.length === 0 ? (
        <EmptyStudioState
          illustration={<FloatingBookOrbSvg className="h-36 w-48" />}
          title="No Short Notes Yet"
          description="Write your own quick study summaries here, or wait for Phase 02+ automatic AI note extraction from your uploaded documents."
          action={
            <Button variant="aurora" onClick={() => setOpen(true)}>
              <FileText className="h-4 w-4" />
              <span>Create First Short Note</span>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <GlassCard key={note.id} interactive>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="cyan">{note.language.toUpperCase()}</Badge>
                <span className="text-[11px] text-[var(--aurora-text-muted)]">
                  {new Date(note.updatedAt).toLocaleDateString()}
                </span>
              </div>
              <CardTitle className="mt-3 font-sinhala">{note.title}</CardTitle>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--aurora-text-secondary)] font-sinhala">
                {note.body}
              </p>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  )
}
