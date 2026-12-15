import { useState } from 'react'
import { Layers, Plus, RotateCw } from 'lucide-react'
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

export function FlashcardsPage() {
  const { flashcardDecks, subjects, addFlashcardDeck } = useStudio()
  const [open, setOpen] = useState(false)
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({})

  const [title, setTitle] = useState('')
  const [subjectId, setSubjectId] = useState('')
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !front.trim() || !back.trim()) return
    addFlashcardDeck({
      title,
      subjectId: subjectId || null,
      front,
      back,
    })
    setTitle('')
    setFront('')
    setBack('')
    setOpen(false)
  }

  const toggleFlip = (deckId: string) => {
    setFlippedIds((prev) => ({ ...prev, [deckId]: !prev[deckId] }))
  }

  return (
    <div className="space-y-6">
      <PageHeader
        pageNumber="08"
        category="Active Recall"
        title="Flashcards"
        subtitle="Interactive flip-card decks built from your study concepts."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="aurora">
                <Plus className="h-4 w-4" />
                <span>Create Flashcard Deck</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Flashcard Deck</DialogTitle>
                <DialogDescription>
                  Create a local active-recall deck with a front prompt and back answer.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Deck Title</label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Deck name..."
                    required
                  />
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
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Front (Prompt)</label>
                  <Input
                    value={front}
                    onChange={(e) => setFront(e.target.value)}
                    placeholder="Question or key term..."
                    required
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium">Back (Answer)</label>
                  <Textarea
                    value={back}
                    onChange={(e) => setBack(e.target.value)}
                    placeholder="Explanation or definition..."
                    required
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="aurora">
                    Create Deck
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      {flashcardDecks.length === 0 ? (
        <EmptyStudioState
          illustration={<FloatingBookOrbSvg className="h-36 w-48" />}
          title="No Flashcard Decks Yet"
          description="Your flashcard studio begins empty. Create a custom deck above, or enable automatic flashcard generation once AI Integration connects in Phase 02+."
          action={
            <Button variant="aurora" onClick={() => setOpen(true)}>
              <Layers className="h-4 w-4" />
              <span>Create First Deck</span>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {flashcardDecks.map((deck) => {
            const isFlipped = Boolean(flippedIds[deck.id])
            const card = deck.cards[0]
            return (
              <GlassCard key={deck.id} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <Badge variant="violet">{deck.cards.length} card(s)</Badge>
                    <span className="text-xs text-[var(--aurora-text-muted)]">
                      {isFlipped ? 'Answer' : 'Prompt'}
                    </span>
                  </div>
                  <CardTitle className="mt-3">{deck.title}</CardTitle>
                  <div className="mt-4 min-h-[120px] rounded-2xl border border-[var(--aurora-border)] bg-gradient-to-br from-violet-500/10 to-cyan-500/10 p-4 flex items-center justify-center text-center">
                    <p className="text-sm font-medium">
                      {isFlipped ? card?.back : card?.front}
                    </p>
                  </div>
                </div>

                <Button
                  variant="glass"
                  className="mt-4 w-full"
                  onClick={() => toggleFlip(deck.id)}
                >
                  <RotateCw className="h-4 w-4" />
                  <span>Flip Card</span>
                </Button>
              </GlassCard>
            )
          })}
        </div>
      )}
    </div>
  )
}
