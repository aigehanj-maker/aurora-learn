import { useState } from 'react'
import { FileText, FolderOpen, Plus, Search } from 'lucide-react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { EmptyStudioState } from '@/components/shared/EmptyStudioState'
import { FloatingBookOrbSvg } from '@/components/illustrations/AuroraIllustrations'
import { GlassCard, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { formatBytes } from '@/lib/utils'

export function KnowledgeLibraryPage() {
  const { documents, subjects, setActivePage } = useStudio()
  const [search, setSearch] = useState('')
  const [selectedSubject, setSelectedSubject] = useState<string>('all')

  const filtered = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(search.toLowerCase()) ||
      doc.fileName.toLowerCase().includes(search.toLowerCase())
    const matchesSubj =
      selectedSubject === 'all' || doc.subjectId === selectedSubject
    return matchesSearch && matchesSubj
  })

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="05"
        category="Indexed Archive"
        title="Knowledge Library"
        subtitle="Browse every document, study pack, and reference staged in your dynamic library."
        actions={
          <Button variant="aurora" onClick={() => setActivePage('content-studio')}>
            <Plus className="h-4 w-4" />
            <span>Stage Files in Studio</span>
          </Button>
        }
      />

      <GlassCard className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--aurora-text-muted)]" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documents or filenames..."
              className="pl-9"
            />
          </div>

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="h-10 rounded-xl border border-[var(--aurora-border)] bg-white/60 dark:bg-[#0B1020]/60 px-3 text-sm"
            aria-label="Filter by subject"
          >
            <option value="all">All Subjects ({documents.length})</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </GlassCard>

      {documents.length === 0 ? (
        <EmptyStudioState
          illustration={<FloatingBookOrbSvg className="h-36 w-48" />}
          title="Your Knowledge Library is Empty"
          description="No sample books or preloaded documents exist here. Upload your own PDF, Markdown, or text resources inside Content Management Studio to populate this library."
          action={
            <Button variant="aurora" onClick={() => setActivePage('content-studio')}>
              <FolderOpen className="h-4 w-4" />
              <span>Open Content Studio</span>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc) => {
            const subj = subjects.find((s) => s.id === doc.subjectId)
            return (
              <GlassCard key={doc.id} interactive className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                      <FileText className="h-5 w-5" />
                    </div>
                    <Badge variant={doc.published ? 'mint' : 'neutral'}>
                      {doc.published ? 'Published' : 'Draft'}
                    </Badge>
                  </div>
                  <CardTitle className="mt-3 truncate">{doc.title}</CardTitle>
                  <CardDescription className="truncate">{doc.fileName}</CardDescription>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--aurora-border)] pt-3 text-xs text-[var(--aurora-text-muted)]">
                  <span>{subj ? subj.title : 'Unassigned'}</span>
                  <span>{formatBytes(doc.fileSize)}</span>
                </div>
              </GlassCard>
            )
          })}
        </div>
      )}
    </div>
  )
}
