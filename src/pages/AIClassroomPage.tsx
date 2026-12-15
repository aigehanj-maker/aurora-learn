import { useEffect, useRef, useState } from 'react'
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eraser,
  FileText,
  Maximize2,
  MessageSquare,
  Minimize2,
  Pause,
  PenTool,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react'
import { motion } from 'motion/react'
import { useStudio } from '@/context/StudioContext'
import { PageHeader } from '@/components/shared/PageHeader'
import { PhaseNoticeBanner } from '@/components/shared/PhaseNoticeBanner'
import { GlassCard } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'

const WAVE_BARS = [24, 48, 72, 42, 86, 64, 38, 92, 58, 74, 40, 82, 52, 68, 34, 60]
const BOARD_COLORS = ['#22D3EE', '#7C3AED', '#EC4899', '#FBBF24', '#FFFFFF']

export function AIClassroomPage() {
  const { subjects, chapters, documents, isReducedMotion, setActivePage } = useStudio()

  const [navCollapsed, setNavCollapsed] = useState(false)
  const [teacherOpen, setTeacherOpen] = useState(true)
  const [fullscreen, setFullscreen] = useState(false)
  const [isPlayingPreview, setIsPlayingPreview] = useState(false)
  const [speed, setSpeed] = useState<'1x' | '1.25x' | '1.5x'>('1x')
  const [timelineStep, setTimelineStep] = useState(0)
  const [volume, setVolume] = useState([70])
  const [showGrid, setShowGrid] = useState(true)
  const [penColor, setPenColor] = useState('#22D3EE')
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen')

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawingRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        canvas.width = rect.width
        canvas.height = rect.height
      }
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [fullscreen, navCollapsed, teacherOpen])

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const rect = canvas.getBoundingClientRect()
    drawingRef.current = true
    ctx.beginPath()
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top)
  }

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const rect = canvas.getBoundingClientRect()
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineWidth = 22
    } else {
      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = penColor
      ctx.lineWidth = 3.5
    }
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top)
    ctx.stroke()
  }

  const endDraw = () => {
    drawingRef.current = false
  }

  const clearBoard = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  const timelineSteps = [
    '01 · Stage Ready',
    '02 · Concept Overview',
    '03 · Visual Sketch',
    '04 · Key Summary',
  ]

  return (
    <div
      className={cn(
        'space-y-5',
        fullscreen &&
          'fixed inset-0 z-50 overflow-y-auto bg-[var(--aurora-bg)] p-4 sm:p-6',
      )}
    >
      {!fullscreen && (
        <PageHeader
          pageNumber="03"
          category="Interactive Stage"
          title="AI Classroom"
          subtitle="Central digital whiteboard, collapsible lesson navigation, voice waveform design, floating playback controls, and source references."
          actions={
            <div className="flex flex-wrap gap-2">
              <Button variant="glass" onClick={() => setTeacherOpen(!teacherOpen)}>
                <MessageSquare className="h-4 w-4" />
                <span>{teacherOpen ? 'Hide' : 'Show'} Ask Teacher</span>
              </Button>
              <Button variant="aurora" onClick={() => setFullscreen(true)}>
                <Maximize2 className="h-4 w-4" />
                <span>Fullscreen Stage</span>
              </Button>
            </div>
          }
        />
      )}

      {fullscreen && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Badge variant="violet">AI Classroom — Fullscreen Stage</Badge>
            <Badge variant="pink">AI Voice & Tutor Offline (Phase 01)</Badge>
          </div>
          <Button variant="glass" size="sm" onClick={() => setFullscreen(false)}>
            <Minimize2 className="h-4 w-4" />
            <span>Exit Fullscreen</span>
          </Button>
        </div>
      )}

      <PhaseNoticeBanner
        title="AI Teacher & Voice Synthesis are in Phase 01 Preview"
        description="You can draw directly on the digital whiteboard, toggle fullscreen, and inspect the playback & waveform UI. Live AI tutoring and voice audio will connect in Phase 02+."
      />

      {/* Main Classroom Grid */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Collapsible Lesson Navigation */}
        <div
          className={cn(
            'transition-all',
            navCollapsed ? 'lg:col-span-1' : 'lg:col-span-3',
          )}
        >
          <GlassCard className="h-full p-4">
            <div className="flex items-center justify-between gap-2">
              {!navCollapsed && (
                <p className="font-display text-sm font-semibold">Lesson Navigation</p>
              )}
              <button
                type="button"
                onClick={() => setNavCollapsed(!navCollapsed)}
                className="rounded-xl p-1.5 hover:bg-violet-500/15 cursor-pointer"
                aria-label="Toggle lesson navigation"
              >
                {navCollapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </button>
            </div>

            {!navCollapsed && (
              <div className="mt-4 space-y-3">
                {subjects.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[var(--aurora-border)] p-4 text-center">
                    <BookOpen className="mx-auto h-6 w-6 text-cyan-500" />
                    <p className="mt-2 text-xs font-semibold">No lessons loaded</p>
                    <p className="mt-1 text-[11px] text-[var(--aurora-text-muted)]">
                      Create subjects and chapters in My Lessons or Content Studio to navigate them here.
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      className="mt-3 w-full"
                      onClick={() => setActivePage('lessons')}
                    >
                      Open My Lessons
                    </Button>
                  </div>
                ) : (
                  subjects.map((subj) => {
                    const subjChaps = chapters.filter((c) => c.subjectId === subj.id)
                    return (
                      <div key={subj.id} className="space-y-1.5">
                        <p className="text-xs font-semibold text-violet-600 dark:text-cyan-300">
                          {subj.title}
                        </p>
                        {subjChaps.length === 0 ? (
                          <p className="text-[11px] text-[var(--aurora-text-muted)]">
                            No chapters yet
                          </p>
                        ) : (
                          subjChaps.map((ch) => (
                            <div
                              key={ch.id}
                              className="rounded-xl border border-[var(--aurora-border)] bg-white/35 dark:bg-white/5 px-2.5 py-2 text-xs"
                            >
                              {ch.order}. {ch.title}
                            </div>
                          ))
                        )}
                      </div>
                    )
                  })
                )}

                {/* Source References */}
                <div className="pt-3 border-t border-[var(--aurora-border)]">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold">
                    <FileText className="h-3.5 w-3.5 text-pink-500" />
                    <span>Source References</span>
                  </p>
                  {documents.length === 0 ? (
                    <p className="text-[11px] text-[var(--aurora-text-muted)]">
                      0 source files attached. Upload files in Content Studio.
                    </p>
                  ) : (
                    <ul className="space-y-1">
                      {documents.slice(0, 4).map((doc) => (
                        <li
                          key={doc.id}
                          className="truncate rounded-lg bg-white/30 dark:bg-white/5 px-2 py-1 text-[11px]"
                        >
                          {doc.fileName}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </GlassCard>
        </div>

        {/* Central Digital Whiteboard + Floating Playback & Waveform */}
        <div
          className={cn(
            'space-y-4',
            navCollapsed && !teacherOpen && 'lg:col-span-11',
            navCollapsed && teacherOpen && 'lg:col-span-8',
            !navCollapsed && !teacherOpen && 'lg:col-span-9',
            !navCollapsed && teacherOpen && 'lg:col-span-6',
          )}
        >
          <GlassCard className="relative overflow-hidden p-4">
            {/* Whiteboard Toolbar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Button
                  size="sm"
                  variant={tool === 'pen' ? 'aurora' : 'glass'}
                  onClick={() => setTool('pen')}
                >
                  <PenTool className="h-3.5 w-3.5" />
                  <span>Draw</span>
                </Button>
                <Button
                  size="sm"
                  variant={tool === 'eraser' ? 'aurora' : 'glass'}
                  onClick={() => setTool('eraser')}
                >
                  <Eraser className="h-3.5 w-3.5" />
                  <span>Erase</span>
                </Button>
                <Button
                  size="sm"
                  variant="glass"
                  onClick={() => setShowGrid(!showGrid)}
                >
                  {showGrid ? 'Hide Grid' : 'Show Grid'}
                </Button>
              </div>

              <div className="flex items-center gap-2">
                {BOARD_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setPenColor(c)
                      setTool('pen')
                    }}
                    className={cn(
                      'h-5 w-5 rounded-full border border-white/50 cursor-pointer transition-transform',
                      penColor === c && tool === 'pen' && 'scale-125 ring-2 ring-cyan-400',
                    )}
                    style={{ backgroundColor: c }}
                    aria-label={`Select color ${c}`}
                  />
                ))}
                <button
                  type="button"
                  onClick={clearBoard}
                  className="ml-1 rounded-xl p-1.5 text-[var(--aurora-text-muted)] hover:bg-pink-500/15 hover:text-pink-500 cursor-pointer"
                  aria-label="Clear whiteboard"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Central Digital Whiteboard Surface */}
            <div
              className={cn(
                'relative h-[340px] sm:h-[400px] w-full overflow-hidden rounded-2xl border border-[var(--aurora-border)] bg-[#0F172A] text-white',
                showGrid &&
                  'bg-[radial-gradient(rgba(148,163,184,0.22)_1px,transparent_1px)] [background-size:20px_20px]',
              )}
            >
              <div className="pointer-events-none absolute left-4 top-3 flex items-center gap-2 opacity-75">
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                <span className="text-[11px] font-medium text-slate-300">
                  Interactive Digital Whiteboard — Sketch freely with mouse or touch
                </span>
              </div>
              <canvas
                ref={canvasRef}
                onPointerDown={startDraw}
                onPointerMove={moveDraw}
                onPointerUp={endDraw}
                onPointerLeave={endDraw}
                className="h-full w-full touch-none cursor-crosshair"
              />
            </div>

            {/* Floating Playback Controls + Animated Voice Waveform */}
            <div className="mt-4 rounded-2xl border border-[var(--aurora-border)] bg-white/45 dark:bg-[#0B1020]/75 p-4 backdrop-blur-xl">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {/* Animated Voice Waveform */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 items-end gap-1 rounded-xl bg-violet-500/10 px-3 py-2">
                    {WAVE_BARS.map((height, idx) => (
                      <motion.span
                        key={idx}
                        className="w-1 rounded-full bg-gradient-to-t from-violet-500 via-cyan-400 to-pink-400"
                        animate={
                          isPlayingPreview && !isReducedMotion
                            ? {
                                height: [
                                  `${Math.max(20, height * 0.4)}%`,
                                  `${height}%`,
                                  `${Math.max(25, height * 0.5)}%`,
                                ],
                              }
                            : { height: `${Math.max(22, height * 0.45)}%` }
                        }
                        transition={{
                          duration: 0.7,
                          repeat: Infinity,
                          delay: idx * 0.05,
                        }}
                      />
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-semibold">Voice Waveform UI</p>
                    <p className="text-[11px] text-[var(--aurora-text-muted)]">
                      Audio synthesis connects in Phase 03
                    </p>
                  </div>
                </div>

                {/* Playback Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="icon"
                    variant="glass"
                    onClick={() => setTimelineStep((s) => Math.max(0, s - 1))}
                    aria-label="Previous timeline step"
                  >
                    <SkipBack className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="aurora"
                    onClick={() => setIsPlayingPreview(!isPlayingPreview)}
                    aria-label="Toggle waveform preview"
                  >
                    {isPlayingPreview ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    size="icon"
                    variant="glass"
                    onClick={() =>
                      setTimelineStep((s) => Math.min(timelineSteps.length - 1, s + 1))
                    }
                    aria-label="Next timeline step"
                  >
                    <SkipForward className="h-4 w-4" />
                  </Button>

                  <button
                    type="button"
                    onClick={() =>
                      setSpeed((prev) =>
                        prev === '1x' ? '1.25x' : prev === '1.25x' ? '1.5x' : '1x',
                      )
                    }
                    className="rounded-xl border border-[var(--aurora-border)] px-2.5 py-1.5 font-mono text-xs font-semibold hover:bg-violet-500/10 cursor-pointer"
                  >
                    {speed}
                  </button>

                  <div className="hidden sm:flex items-center gap-2 w-24 pl-1">
                    <Volume2 className="h-4 w-4 text-[var(--aurora-text-muted)]" />
                    <Slider value={volume} onValueChange={setVolume} max={100} step={1} />
                  </div>
                </div>
              </div>

              {/* Lesson Timeline */}
              <div className="mt-4 pt-3 border-t border-[var(--aurora-border)]">
                <div className="mb-2 flex items-center justify-between text-[11px] text-[var(--aurora-text-muted)]">
                  <span>Lesson Timeline Preview</span>
                  <span>{timelineSteps[timelineStep]}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {timelineSteps.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setTimelineStep(idx)}
                      className={cn(
                        'rounded-xl border px-2.5 py-1.5 text-left text-[11px] font-medium transition-all cursor-pointer',
                        timelineStep === idx
                          ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-700 dark:text-cyan-200'
                          : 'border-[var(--aurora-border)] text-[var(--aurora-text-muted)] hover:text-[var(--aurora-text)]',
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Ask Teacher Panel */}
        {teacherOpen && (
          <div className="lg:col-span-3">
            <GlassCard className="flex h-full flex-col justify-between p-4">
              <div>
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-semibold">Ask Teacher</p>
                  <Badge variant="pink">Offline</Badge>
                </div>
                <p className="mt-1 text-xs text-[var(--aurora-text-muted)]">
                  Conversational tutoring panel
                </p>

                <div className="mt-4 rounded-2xl border border-dashed border-[var(--aurora-border)] bg-white/30 dark:bg-white/5 p-4 text-center">
                  <Sparkles className="mx-auto h-6 w-6 text-violet-500" />
                  <p className="mt-2 text-xs font-semibold">
                    AI Tutor Not Connected Yet
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--aurora-text-muted)]">
                    To protect accuracy, Phase 01 does not simulate AI answers. Connect an AI provider in AI Integration Settings during Phase 02+.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-3 w-full"
                    onClick={() => setActivePage('ai-settings')}
                  >
                    View AI Settings
                  </Button>
                </div>
              </div>

              <div className="mt-4 space-y-2 pt-3 border-t border-[var(--aurora-border)]">
                <input
                  type="text"
                  disabled
                  placeholder="AI prompt disabled in Phase 01..."
                  className="h-10 w-full rounded-xl border border-[var(--aurora-border)] bg-white/30 dark:bg-white/5 px-3 text-xs opacity-65 cursor-not-allowed"
                />
                <Button disabled className="w-full" variant="glass" size="sm">
                  Send Question (Phase 02+)
                </Button>
              </div>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  )
}
