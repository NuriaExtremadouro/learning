// Turns raw pointer samples into smooth, curved stroke pieces (no canvas here, so it is easy to test).
// Pipeline: ignore tiny moves -> stabilize (moving average) -> quadratic curves through midpoints.

export type Point = { x: number; y: number }

/** One pointer reading, already in canvas units. */
export type StrokeSample = Point & { pressure: number; pointerType: string }

/** A quadratic curve piece to draw with `quadraticCurveTo`. */
export type StrokeSegment = { from: Point; control: Point; to: Point; width: number }

export type Stroke = {
  /** The dot drawn on pointer down, so a single tap leaves a mark. */
  dot: Point & { radius: number }
  /** Adds a sample; returns the pieces that are ready to draw (often none or one). */
  add: (sample: StrokeSample) => StrokeSegment[]
  /** Finishes the stroke exactly where the pointer was lifted. */
  end: () => StrokeSegment[]
}

export const LINE_WIDTH = 18
/** 0-1. Lower = smoother lines that trail a bit more behind the pen; 1 = no smoothing. */
export const SMOOTHING = 0.35
/** Moves shorter than this (canvas units out of 512) are ignored: they are hand tremble, not intent. */
export const MIN_DISTANCE = 1.5
/** How quickly the line width follows pen pressure (0-1). Avoids a flickering width. */
const WIDTH_SMOOTHING = 0.3

/**
 * Line width for a sample. Only pens report real pressure; mouse and fingers keep a fixed width.
 * Goes from half to one and a half times `LINE_WIDTH`, which is exactly `LINE_WIDTH` at the default pressure (0.5).
 */
export function widthFor(sample: Pick<StrokeSample, 'pressure' | 'pointerType'>): number {
  if (sample.pointerType !== 'pen' || sample.pressure <= 0) return LINE_WIDTH
  return LINE_WIDTH * (0.5 + Math.min(sample.pressure, 1))
}

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
const midpoint = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
const toPoint = ({ x, y }: Point): Point => ({ x, y })

export function startStroke(sample: StrokeSample): Stroke {
  const start = toPoint(sample)
  let lastAccepted: Point = start // last raw sample that passed the distance filter
  let lastRaw: Point = start // last raw sample seen, even if filtered
  let smoothed: Point = start // stabilized position
  let curveStart: Point = start // where the next curve piece begins
  let width = widthFor(sample)

  return {
    dot: { x: start.x, y: start.y, radius: width / 2 },

    add(next) {
      lastRaw = toPoint(next)
      if (distance(lastRaw, lastAccepted) < MIN_DISTANCE) return []
      lastAccepted = lastRaw

      const previous = smoothed
      smoothed = {
        x: smoothed.x + (lastRaw.x - smoothed.x) * SMOOTHING,
        y: smoothed.y + (lastRaw.y - smoothed.y) * SMOOTHING,
      }
      width += (widthFor(next) - width) * WIDTH_SMOOTHING

      // Curve from the last midpoint to the next one, bending through the previous smoothed point.
      const to = midpoint(previous, smoothed)
      const segment = { from: curveStart, control: previous, to, width }
      curveStart = to
      return [segment]
    },

    end() {
      // The stabilizer trails behind the pen: close the gap up to where the pointer actually was.
      if (distance(curveStart, lastRaw) < 0.01) return []
      const segment = { from: curveStart, control: smoothed, to: lastRaw, width }
      curveStart = lastRaw
      smoothed = lastRaw
      return [segment]
    },
  }
}
