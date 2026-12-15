import { useState } from 'react'
import { Layers, Palette, Plus, Sparkles } from 'lucide-react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { PhaseNoticeBanner } from '@/components/shared/PhaseNoticeBanner'
import { EmptyStudioState } from '@/components/shared/EmptyStudioState'
import { VisualPrismStudioSvg } from '@/components/illustrations/AuroraIllustrations'
import { GlassCard, CardTitle, CardDescription } from '@/components/ui/card'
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
  Tabs,
  TabsList,
  TabsTrigger,
} from '@/components/ui/primitives'
import type { VisualResource } from '@/types/studio'

export function VisualLearningStudioPage() {
  const { visualResources, subjects, addVisualResource } = useStudio()
  const [filter, setFilter] = useState<'all' | VisualResource['category']>('all')
  const [open, setOpen] = useState(false)

  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<VisualResource['category']>('diagram')
  const [subjectId, setSubjectId] = useState<string>('')
  const [description, setDescription] = useState('')

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    addVisualResource({
      title,
      category,
      subjectId: subjectId || null,
      description: description || 'Custom visual study asset',
    })
    setTitle('')
    setDescription('')
    setOpen(false)
  }

  const visible =
    filter === 'all'
      ? visualResources
      : visualResources.filter((v) => v.category === filter)

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="06"
        category="Spatial & Diagrammatic"
        title="Visual Learning Studio"
        subtitle="Curate diagrams, concept maps, infographics, and visual learning cards tailored to your subjects."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="aurora">
                <Plus className="h-4 w-4" />
                <span>Add Visual Card</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Visual Resource</DialogTitle>
                <DialogDescription>
                  Organize a visual concept card inside your studio gallery.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Title</label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter diagram or visual title..."
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium">Type</label>
                    <select
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as VisualResource['category'])
                      }
                      className="h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/70 dark:bg-[#0B1020]/70 px-3 text-sm"
                    >
                      <option value="diagram">Diagram</option>
                      <option value="mindmap">Mind Map</option>
                      <option value="infographic">Infographic</option>
                      <option value="3d-model">3D Concept</option>
                    </select>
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
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Description</label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the visual concept..."
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="aurora">
                    Save Visual Card
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <PhaseNoticeBanner
        title="Automated AI Visual Generation Connects in Phase 02+"
        description="In Phase 01 you can organize and preview your own visual study cards. AI-generated interactive diagrams and 3D scene synthesis will be enabled later."
      />

      <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
        <TabsList>
          <TabsTrigger value="all">All ({visualResources.length})</TabsTrigger>
          <TabsTrigger value="diagram">Diagrams</TabsTrigger>
          <TabsTrigger value="mindmap">Mind Maps</TabsTrigger>
          <TabsTrigger value="infographic">Infographics</TabsTrigger>
          <TabsTrigger value="3d-model">3D Concepts</TabsTrigger>
        </TabsList>
      </Tabs>

      {visible.length === 0 ? (
        <EmptyStudioState
          illustration={<VisualPrismStudioSvg className="h-36 w-48" />}
          title="No Visual Resources Created Yet"
          description="Your Visual Learning Studio starts blank. Add a diagram or mind map card above to organize spatial learning resources."
          action={
            <Button variant="aurora" onClick={() => setOpen(true)}>
              <Palette className="h-4 w-4" />
              <span>Create Visual Resource</span>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <GlassCard key={item.id} interactive>
              <div className="mb-3 flex h-32 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 via-cyan-500/15 to-pink-500/20 border border-[var(--aurora-border)]">
                <Layers className="h-10 w-10 text-cyan-500" />
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="pink">{item.category}</Badge>
                <Sparkles className="h-4 w-4 text-amber-400" />
              </div>
              <CardTitle className="mt-2.5">{item.title}</CardTitle>
              <CardDescription className="mt-1">{item.description}</CardDescription>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  )
}
