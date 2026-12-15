import { useRef, useState } from 'react'
import {
  CheckCircle2,
  Code2,
  FileText,
  FolderPlus,
  History,
  Plus,
  Save,
  UploadCloud,
} from 'lucide-react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { PhaseNoticeBanner } from '@/components/shared/PhaseNoticeBanner'
import { GlassCard, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input, Textarea } from '@/components/ui/input'
import {
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/primitives'
import { cn, formatBytes } from '@/lib/utils'
import type { DocumentStage } from '@/types/studio'

const PIPELINE_STAGES: Array<{ id: DocumentStage; label: string; desc: string }> = [
  { id: 'uploaded', label: '01 · Local Staged', desc: 'File metadata captured in browser' },
  { id: 'indexed', label: '02 · Text Indexing', desc: 'Connects in Phase 02+ backend' },
  { id: 'structured', label: '03 · AI Structuring', desc: 'Connects in Phase 02+ AI pipeline' },
  { id: 'ready', label: '04 · Studio Ready', desc: 'Available to Classroom & Study tools' },
]

export function ContentStudioPage() {
  const {
    subjects,
    chapters,
    documents,
    addSubject,
    addChapter,
    addDocument,
    updateDocument,
  } = useStudio()

  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null)

  const [newSubjName, setNewSubjName] = useState('')
  const [newChapName, setNewChapName] = useState('')
  const [targetSubjId, setTargetSubjId] = useState('')
  const [targetChapId, setTargetChapId] = useState('')

  const selectedDoc =
    documents.find((d) => d.id === selectedDocId) ?? documents[0] ?? null

  const [draftMarkdown, setDraftMarkdown] = useState<string>('')
  const [draftTitle, setDraftTitle] = useState<string>('')
  const [activeDocSyncedId, setActiveDocSyncedId] = useState<string | null>(null)

  if (selectedDoc && selectedDoc.id !== activeDocSyncedId) {
    setActiveDocSyncedId(selectedDoc.id)
    setDraftMarkdown(selectedDoc.markdownContent)
    setDraftTitle(selectedDoc.title)
  }

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    for (const file of Array.from(files)) {
      let previewText: string | undefined
      if (
        file.type.startsWith('text/') ||
        file.name.endsWith('.md') ||
        file.name.endsWith('.json')
      ) {
        try {
          previewText = await file.text()
        } catch {
          previewText = undefined
        }
      }
      const doc = addDocument({
        title: file.name.replace(/\.[^/.]+$/, ''),
        fileName: file.name,
        fileType: file.type || 'application/octet-stream',
        fileSize: file.size,
        subjectId: targetSubjId || null,
        chapterId: targetChapId || null,
        markdownContent: previewText,
      })
      setSelectedDocId(doc.id)
      setActiveDocSyncedId(doc.id)
      setDraftTitle(doc.title)
      setDraftMarkdown(doc.markdownContent)
    }
  }

  const handleQuickCreateSubject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newSubjName.trim()) return
    const created = addSubject({
      title: newSubjName,
      subtitle: 'Created in Content Studio',
      language: 'bilingual',
      accent: 'violet',
    })
    setTargetSubjId(created.id)
    setNewSubjName('')
  }

  const handleQuickCreateChapter = (e: React.FormEvent) => {
    e.preventDefault()
    if (!targetSubjId || !newChapName.trim()) return
    const created = addChapter({
      subjectId: targetSubjId,
      title: newChapName,
      summary: 'Created in Content Studio',
    })
    setTargetChapId(created.id)
    setNewChapName('')
  }

  const handleSaveEditor = () => {
    if (!selectedDoc) return
    updateDocument(
      selectedDoc.id,
      {
        title: draftTitle,
        markdownContent: draftMarkdown,
      },
      'Updated title & content in local editor',
    )
  }

  const availableChapters = chapters.filter((c) => c.subjectId === targetSubjId)

  const jsonManifest = selectedDoc
    ? {
        schemaVersion: 'aurora.content.v1',
        phase: 'phase-01-local-preview',
        document: {
          id: selectedDoc.id,
          title: selectedDoc.title,
          fileName: selectedDoc.fileName,
          fileType: selectedDoc.fileType,
          fileSizeBytes: selectedDoc.fileSize,
          subjectId: selectedDoc.subjectId,
          chapterId: selectedDoc.chapterId,
          pipelineStage: selectedDoc.stage,
          published: selectedDoc.published,
          versionCount: selectedDoc.versions.length,
          updatedAt: selectedDoc.updatedAt,
        },
      }
    : {
        schemaVersion: 'aurora.content.v1',
        phase: 'phase-01-local-preview',
        subjectsCount: subjects.length,
        chaptersCount: chapters.length,
        documentsCount: documents.length,
        note: 'Stage a file or create a subject to inspect dynamic JSON output.',
      }

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="12"
        category="Authoring Workspace"
        title="Content Management Studio"
        subtitle="Drag-and-drop uploads, dynamic subject & chapter organization, content editor, JSON schema preview, pipeline timeline, version history, and publishing controls."
      />

      <PhaseNoticeBanner
        title="Local-Only Staging (No Backend Upload or AI Parsing Yet)"
        description="Files dropped here stay inside your browser memory during Phase 01. No data is uploaded externally and no API key is required."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Upload + Subject/Chapter Manager + Document Library */}
        <div className="space-y-6 lg:col-span-5">
          {/* Drag-and-drop Upload Area */}
          <GlassCard>
            <CardTitle>Upload Learning Materials</CardTitle>
            <CardDescription>
              Drop PDF, Markdown, Text, or JSON files to stage them dynamically
            </CardDescription>

            <div
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragging(false)
                void handleFiles(e.dataTransfer.files)
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  fileInputRef.current?.click()
                }
              }}
              className={cn(
                'mt-4 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-all cursor-pointer',
                isDragging
                  ? 'border-cyan-400 bg-cyan-500/15 scale-[1.01]'
                  : 'border-[var(--aurora-border)] bg-white/30 dark:bg-white/5 hover:border-violet-400/50',
              )}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-lg">
                <UploadCloud className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold">
                Drop files here or click to browse
              </p>
              <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">
                Supports .pdf, .md, .txt, .json (local browser preview)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) => void handleFiles(e.target.files)}
              />
            </div>
          </GlassCard>

          {/* Subject & Chapter Management */}
          <GlassCard>
            <div className="mb-3 flex items-center justify-between">
              <CardTitle>Subject & Chapter Manager</CardTitle>
              <FolderPlus className="h-4 w-4 text-cyan-500" />
            </div>

            <div className="space-y-3">
              <form onSubmit={handleQuickCreateSubject} className="flex gap-2">
                <Input
                  value={newSubjName}
                  onChange={(e) => setNewSubjName(e.target.value)}
                  placeholder="New subject name..."
                />
                <Button type="submit" size="sm" variant="aurora">
                  <Plus className="h-4 w-4" />
                </Button>
              </form>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={targetSubjId}
                  onChange={(e) => {
                    setTargetSubjId(e.target.value)
                    setTargetChapId('')
                  }}
                  className="h-10 rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-xs"
                  aria-label="Target subject"
                >
                  <option value="">Select Subject ({subjects.length})</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>

                <select
                  value={targetChapId}
                  onChange={(e) => setTargetChapId(e.target.value)}
                  disabled={!targetSubjId}
                  className="h-10 rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-xs disabled:opacity-50"
                  aria-label="Target chapter"
                >
                  <option value="">Select Chapter ({availableChapters.length})</option>
                  {availableChapters.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.order}. {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {targetSubjId && (
                <form onSubmit={handleQuickCreateChapter} className="flex gap-2">
                  <Input
                    value={newChapName}
                    onChange={(e) => setNewChapName(e.target.value)}
                    placeholder="Add chapter to selected subject..."
                  />
                  <Button type="submit" size="sm" variant="glass">
                    Add
                  </Button>
                </form>
              )}
            </div>
          </GlassCard>

          {/* Document Library */}
          <GlassCard>
            <div className="mb-3 flex items-center justify-between">
              <CardTitle>Document Library</CardTitle>
              <Badge variant="violet">{documents.length} files</Badge>
            </div>

            {documents.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--aurora-border)] p-5 text-center text-xs text-[var(--aurora-text-muted)]">
                No documents staged yet. Drop a file above or create an empty draft below.
                <div className="mt-3">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const doc = addDocument({
                        title: 'Untitled Study Draft',
                        fileName: 'untitled-draft.md',
                        fileType: 'text/markdown',
                        fileSize: 128,
                        subjectId: targetSubjId || null,
                        chapterId: targetChapId || null,
                      })
                      setSelectedDocId(doc.id)
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>New Blank Markdown Draft</span>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {documents.map((doc) => {
                  const active = selectedDoc?.id === doc.id
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setSelectedDocId(doc.id)}
                      className={cn(
                        'flex w-full items-center justify-between gap-2 rounded-2xl border p-3 text-left transition-all cursor-pointer',
                        active
                          ? 'border-cyan-400/60 bg-cyan-500/15'
                          : 'border-[var(--aurora-border)] bg-white/30 dark:bg-white/5 hover:border-violet-400/40',
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText className="h-4 w-4 shrink-0 text-violet-500 dark:text-cyan-300" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{doc.title}</p>
                          <p className="text-[11px] text-[var(--aurora-text-muted)] truncate">
                            {doc.fileName} · {formatBytes(doc.fileSize)}
                          </p>
                        </div>
                      </div>
                      <Badge variant={doc.published ? 'mint' : 'neutral'}>
                        {doc.published ? 'Published' : 'Draft'}
                      </Badge>
                    </button>
                  )
                })}
              </div>
            )}
          </GlassCard>
        </div>

        {/* Right Column: Content Editor, JSON Preview, Processing Timeline, Version History, Publishing */}
        <div className="space-y-6 lg:col-span-7">
          {/* Processing Status Timeline */}
          <GlassCard>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle>Processing Status Timeline</CardTitle>
                <CardDescription>
                  Automated indexing & AI structuring activate in Phase 02+
                </CardDescription>
              </div>
              <Badge variant="cyan">Phase 01 Preview</Badge>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-4">
              {PIPELINE_STAGES.map((stage, idx) => {
                const isDone = selectedDoc && idx === 0
                return (
                  <div
                    key={stage.id}
                    className={cn(
                      'rounded-2xl border p-3 text-xs',
                      isDone
                        ? 'border-emerald-400/50 bg-emerald-500/10'
                        : 'border-[var(--aurora-border)] bg-white/25 dark:bg-white/5 opacity-80',
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{stage.label}</span>
                      {isDone && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      )}
                    </div>
                    <p className="mt-1 text-[11px] text-[var(--aurora-text-muted)]">
                      {stage.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </GlassCard>

          {/* Tabs: Content Editor | JSON Preview | Version History */}
          <GlassCard>
            <Tabs defaultValue="editor">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <TabsList>
                  <TabsTrigger value="editor">
                    <FileText className="h-3.5 w-3.5" />
                    <span>Content Editor</span>
                  </TabsTrigger>
                  <TabsTrigger value="json">
                    <Code2 className="h-3.5 w-3.5" />
                    <span>JSON Preview</span>
                  </TabsTrigger>
                  <TabsTrigger value="versions">
                    <History className="h-3.5 w-3.5" />
                    <span>Version History</span>
                  </TabsTrigger>
                </TabsList>

                {/* Publishing Controls */}
                {selectedDoc && (
                  <div className="flex items-center gap-3 rounded-2xl border border-[var(--aurora-border)] px-3 py-1.5">
                    <span className="text-xs font-medium">
                      {selectedDoc.published ? 'Published' : 'Draft Mode'}
                    </span>
                    <Switch
                      checked={selectedDoc.published}
                      onCheckedChange={(checked) =>
                        updateDocument(
                          selectedDoc.id,
                          { published: checked },
                          checked ? 'Marked as Published' : 'Reverted to Draft',
                        )
                      }
                      aria-label="Toggle published status"
                    />
                  </div>
                )}
              </div>

              <TabsContent value="editor" className="space-y-4">
                {!selectedDoc ? (
                  <div className="rounded-2xl border border-dashed border-[var(--aurora-border)] p-8 text-center text-sm text-[var(--aurora-text-muted)]">
                    Select or upload a document on the left to edit its title and content.
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium">
                        Document Title
                      </label>
                      <Input
                        value={draftTitle}
                        onChange={(e) => setDraftTitle(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium">
                        Markdown / Bilingual Content
                      </label>
                      <Textarea
                        value={draftMarkdown}
                        onChange={(e) => setDraftMarkdown(e.target.value)}
                        className="min-h-[240px] font-mono text-xs sm:text-sm"
                      />
                    </div>
                    <div className="flex justify-end">
                      <Button variant="aurora" onClick={handleSaveEditor}>
                        <Save className="h-4 w-4" />
                        <span>Save Local Revision</span>
                      </Button>
                    </div>
                  </>
                )}
              </TabsContent>

              <TabsContent value="json">
                <pre className="max-h-[340px] overflow-auto rounded-2xl border border-[var(--aurora-border)] bg-[#0B1020] p-4 font-mono text-xs text-cyan-200">
                  {JSON.stringify(jsonManifest, null, 2)}
                </pre>
              </TabsContent>

              <TabsContent value="versions">
                {!selectedDoc ? (
                  <p className="text-sm text-[var(--aurora-text-muted)]">
                    Select a document to view its local revision history.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {selectedDoc.versions.map((v) => (
                      <div
                        key={`${v.version}-${v.timestamp}`}
                        className="flex items-center justify-between rounded-2xl border border-[var(--aurora-border)] bg-white/30 dark:bg-white/5 p-3 text-xs"
                      >
                        <div>
                          <span className="font-mono font-semibold text-violet-500 dark:text-cyan-300">
                            {v.version}
                          </span>
                          <span className="mx-2">·</span>
                          <span>{v.note}</span>
                        </div>
                        <span className="text-[11px] text-[var(--aurora-text-muted)]">
                          {new Date(v.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
