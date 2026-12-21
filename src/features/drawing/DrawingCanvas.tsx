import { useImperativeHandle, useRef, type PointerEvent, type Ref } from 'react'
import { GridOverlay } from './GridOverlay'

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
const LINE_WIDTH = 18
const INK = '#4a4039'

type Point = { x: number; y: number }

/** Free-hand drawing square for one character. Works with mouse, touch and stylus (Pointer Events). */
export function DrawingCanvas({ ref, label, onDrawingChange }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const lastPoint = useRef<Point | null>(null)
  const hasDrawing = useRef(false)

  function context() {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return null
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = LINE_WIDTH
    ctx.strokeStyle = INK
    ctx.fillStyle = INK
    return ctx
  }

  function setHasDrawing(value: boolean) {
    if (hasDrawing.current === value) return
    hasDrawing.current = value
    onDrawingChange?.(value)
  }

  // Maps screen coordinates to the canvas' internal resolution.
  function toCanvasPoint(event: PointerEvent<HTMLCanvasElement>): Point {
    const rect = event.currentTarget.getBoundingClientRect()
    const scaleX = rect.width ? SIZE / rect.width : 1
    const scaleY = rect.height ? SIZE / rect.height : 1
    return { x: (event.clientX - rect.left) * scaleX, y: (event.clientY - rect.top) * scaleY }
  }

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    // Keep receiving moves even if the finger/pen leaves the square mid-stroke.
    event.currentTarget.setPointerCapture?.(event.pointerId)
    const point = toCanvasPoint(event)
    lastPoint.current = point
    const ctx = context()
    if (ctx) {
      // A dot, so a single tap leaves a mark.
      ctx.beginPath()
      ctx.arc(point.x, point.y, LINE_WIDTH / 2, 0, Math.PI * 2)
      ctx.fill()
    }
    setHasDrawing(true)
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    if (!lastPoint.current) return
    const point = toCanvasPoint(event)
    const ctx = context()
    if (ctx) {
      ctx.beginPath()
      ctx.moveTo(lastPoint.current.x, lastPoint.current.y)
      ctx.lineTo(point.x, point.y)
      ctx.stroke()
    }
    lastPoint.current = point
  }

  function endStroke() {
    lastPoint.current = null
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
