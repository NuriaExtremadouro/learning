import { useImperativeHandle, useRef, type PointerEvent, type Ref } from 'react'
import { GridOverlay } from './GridOverlay'
import { startStroke, type Stroke, type StrokeSample, type StrokeSegment } from './strokeSmoothing'

export type DrawingCanvasHandle = {
  clear: () => void
  /** PNG with a transparent background (the grid is not included). */
  toDataURL: () => string
}

type DrawingCanvasProps = {
  ref?: Ref<DrawingCanvasHandle>
  label: string
  onDrawingChange?: (hasDrawing: boolean) => void
}

// Fixed internal resolution; CSS scales the canvas to its container, so no resize handling is needed.
const SIZE = 512
const INK = '#4a4039'

/** Free-hand drawing square for one character. Works with mouse, touch and stylus (Pointer Events). */
export function DrawingCanvas({ ref, label, onDrawingChange }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stroke = useRef<Stroke | null>(null)
  const hasDrawing = useRef(false)

  function context() {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return null
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = INK
    ctx.fillStyle = INK
    return ctx
  }

  function setHasDrawing(value: boolean) {
    if (hasDrawing.current === value) return
    hasDrawing.current = value
    onDrawingChange?.(value)
  }

  // Maps screen coordinates to the canvas' internal resolution, keeping pressure and pointer type.
  function toSample(canvas: HTMLCanvasElement, event: globalThis.PointerEvent): StrokeSample {
    const rect = canvas.getBoundingClientRect()
    const scaleX = rect.width ? SIZE / rect.width : 1
    const scaleY = rect.height ? SIZE / rect.height : 1
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
      pressure: event.pressure,
      pointerType: event.pointerType,
    }
  }

  function drawSegments(segments: StrokeSegment[]) {
    const ctx = context()
    if (!ctx) return
    for (const { from, control, to, width } of segments) {
      ctx.lineWidth = width
      ctx.beginPath()
      ctx.moveTo(from.x, from.y)
      ctx.quadraticCurveTo(control.x, control.y, to.x, to.y)
      ctx.stroke()
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    // Keep receiving moves even if the finger/pen leaves the square mid-stroke.
    event.currentTarget.setPointerCapture?.(event.pointerId)
    stroke.current = startStroke(toSample(event.currentTarget, event.nativeEvent))
    const { dot } = stroke.current
    const ctx = context()
    if (ctx) {
      // A dot, so a single tap leaves a mark.
      ctx.beginPath()
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
      ctx.fill()
    }
    setHasDrawing(true)
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    if (!stroke.current) return
    const canvas = event.currentTarget
    // Coalesced events: every reading since the last frame, so curves follow the pen closely.
    const coalesced = event.nativeEvent.getCoalescedEvents?.() ?? []
    const readings = coalesced.length > 0 ? coalesced : [event.nativeEvent]
    for (const reading of readings) {
      drawSegments(stroke.current.add(toSample(canvas, reading)))
    }
  }

  function endStroke() {
    if (stroke.current) drawSegments(stroke.current.end())
    stroke.current = null
  }

  useImperativeHandle(ref, () => ({
    clear() {
      context()?.clearRect(0, 0, SIZE, SIZE)
      setHasDrawing(false)
    },
    toDataURL() {
      return canvasRef.current?.toDataURL('image/png') ?? ''
    },
  }))

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border-2 border-line bg-white shadow-soft">
      <GridOverlay />
      <canvas
        ref={canvasRef}
        width={SIZE}
        height={SIZE}
        role="img"
        aria-label={label}
        // touch-none: stop the page from scrolling or zooming while drawing.
        className="absolute inset-0 size-full cursor-crosshair touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endStroke}
        onPointerCancel={endStroke}
      />
    </div>
  )
}
