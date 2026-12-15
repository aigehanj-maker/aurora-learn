import { useEffect, useRef, useState } from 'react'
import {
  Circle,
  Download,
  Eraser,
  Grid,
  Minus,
  PenTool,
  Sparkles,
  Square,
  Trash2,
  Undo2,
} from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'

type BoardTool = 'pen' | 'highlighter' | 'line' | 'rect' | 'circle' | 'eraser'

const PALETTE = ['#7C3AED', '#22D3EE', '#EC4899', '#FBBF24', '#10B981', '#F8FAFC']

export function SmartWhiteboardPage() {
  const [tool, setTool] = useState<BoardTool>('pen')
  const [color, setColor] = useState('#22D3EE')
  const [strokeSize, setStrokeSize] = useState([4])
  const [backgroundMode, setBackgroundMode] = useState<'dots' | 'grid' | 'blank'>('dots')
  const [history, setHistory] = useState<ImageData[]>([])

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isDrawing = useRef(false)
  const startPoint = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
  const snapshotRef = useRef<ImageData | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width || 960
    canvas.height = rect.height || 520
  }, [])

  const saveSnapshot = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height)
    setHistory((prev) => [...prev.slice(-15), data])
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    saveSnapshot()
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    isDrawing.current = true
    startPoint.current = { x, y }
    snapshotRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    if (tool === 'pen' || tool === 'highlighter' || tool === 'eraser') {
      ctx.globalCompositeOperation =
        tool === 'eraser' ? 'destination-out' : 'source-over'
      ctx.globalAlpha = tool === 'highlighter' ? 0.32 : 1
      ctx.strokeStyle = color
      ctx.lineWidth =
        tool === 'highlighter'
          ? strokeSize[0] * 3.5
          : tool === 'eraser'
            ? strokeSize[0] * 4
            : strokeSize[0]
      ctx.lineTo(x, y)
      ctx.stroke()
      return
    }

    if (snapshotRef.current) {
      ctx.putImageData(snapshotRef.current, 0, 0)
    }
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
    ctx.strokeStyle = color
    ctx.lineWidth = strokeSize[0]

    const sx = startPoint.current.x
    const sy = startPoint.current.y
    ctx.beginPath()
    if (tool === 'line') {
      ctx.moveTo(sx, sy)
      ctx.lineTo(x, y)
      ctx.stroke()
    } else if (tool === 'rect') {
      ctx.strokeRect(sx, sy, x - sx, y - sy)
    } else if (tool === 'circle') {
      const r = Math.hypot(x - sx, y - sy)
      ctx.arc(sx, sy, r, 0, Math.PI * 2)
      ctx.stroke()
    }
  }

  const handlePointerUp = () => {
    isDrawing.current = false
    snapshotRef.current = null
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (ctx) {
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }
  }

  const handleUndo = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || history.length === 0) return
    const last = history[history.length - 1]
    ctx.putImageData(last, 0, 0)
    setHistory((prev) => prev.slice(0, -1))
  }

  const handleClear = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    saveSnapshot()
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  const handleExportPng = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = url
    link.download = 'aurora-whiteboard-sketch.png'
    link.click()
  }

  return (
    <div className="space-y-5">
      <PageHeader
        pageNumber="04"
        category="Creative Canvas"
        title="Smart Whiteboard"
        subtitle="Freeform visual thinking studio with Aurora color inks, geometric shapes, undo history, and PNG export."
        phaseLabel="Interactive Canvas Ready"
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="glass" onClick={handleExportPng}>
              <Download className="h-4 w-4" />
              <span>Export PNG</span>
            </Button>
            <Button variant="outline" disabled title="Connects in Phase 02+">
              <Sparkles className="h-4 w-4" />
              <span>AI Auto-Diagram (Phase 02+)</span>
            </Button>
          </div>
        }
      />

      <GlassCard className="p-4">
        {/* Tools Row */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'pen', label: 'Pen', icon: PenTool },
                { id: 'highlighter', label: 'Highlight', icon: Sparkles },
                { id: 'line', label: 'Line', icon: Minus },
                { id: 'rect', label: 'Box', icon: Square },
                { id: 'circle', label: 'Circle', icon: Circle },
                { id: 'eraser', label: 'Eraser', icon: Eraser },
              ] as const
            ).map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.id}
                  size="sm"
                  variant={tool === item.id ? 'aurora' : 'glass'}
                  onClick={() => setTool(item.id)}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              {PALETTE.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  onClick={() => setColor(swatch)}
                  className={cn(
                    'h-6 w-6 rounded-full border border-white/40 cursor-pointer transition-transform',
                    color === swatch && 'scale-125 ring-2 ring-cyan-400',
                  )}
                  style={{ backgroundColor: swatch }}
                  aria-label={`Color ${swatch}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 w-28">
              <span className="text-[11px] text-[var(--aurora-text-muted)]">Size</span>
              <Slider
                value={strokeSize}
                onValueChange={setStrokeSize}
                min={1}
                max={14}
                step={1}
              />
            </div>

            <Button
              size="sm"
              variant="glass"
              onClick={() =>
                setBackgroundMode((prev) =>
                  prev === 'dots' ? 'grid' : prev === 'grid' ? 'blank' : 'dots',
                )
              }
            >
              <Grid className="h-3.5 w-3.5" />
              <span className="capitalize">{backgroundMode}</span>
            </Button>

            <Button
              size="sm"
              variant="glass"
              onClick={handleUndo}
              disabled={history.length === 0}
            >
              <Undo2 className="h-3.5 w-3.5" />
            </Button>

            <Button size="sm" variant="pink" onClick={handleClear}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Canvas */}
        <div
          className={cn(
            'relative h-[440px] sm:h-[520px] w-full overflow-hidden rounded-2xl border border-[var(--aurora-border)] bg-[#0B1020]',
            backgroundMode === 'dots' &&
              'bg-[radial-gradient(rgba(148,163,184,0.25)_1px,transparent_1px)] [background-size:22px_22px]',
            backgroundMode === 'grid' &&
              'bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:28px_28px]',
          )}
        >
          <div className="pointer-events-none absolute right-4 top-3">
            <Badge variant="neutral">Local Canvas Mode</Badge>
          </div>
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="h-full w-full touch-none cursor-crosshair"
          />
        </div>
      </GlassCard>
    </div>
  )
}
