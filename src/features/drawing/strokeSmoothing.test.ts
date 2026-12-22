import { describe, expect, it } from 'vitest'
import { LINE_WIDTH, MIN_DISTANCE, startStroke, widthFor, type StrokeSample } from './strokeSmoothing'

const sample = (x: number, y: number, pressure = 0.5, pointerType = 'touch'): StrokeSample => ({
  x,
  y,
  pressure,
  pointerType,
})

/** A horizontal line at y = 100 with a ±6 tremble on every sample. */
function shakyLine(): StrokeSample[] {
  return Array.from({ length: 50 }, (_, index) => sample(index * 4, 100 + (index % 2 ? 6 : -6)))
}

describe('startStroke', () => {
  it('starts with a dot at the first point', () => {
    expect(startStroke(sample(10, 20)).dot).toEqual({ x: 10, y: 20, radius: LINE_WIDTH / 2 })
  })

  it('smooths out hand tremble', () => {
    const [first, ...rest] = shakyLine()
    const stroke = startStroke(first)
    const drawn = rest.flatMap((point) => stroke.add(point)).map((segment) => segment.to)
    const maxDeviation = Math.max(...drawn.slice(5).map((point) => Math.abs(point.y - 100)))
    expect(maxDeviation).toBeLessThan(2) // the input deviates by 6
  })

  it('ends exactly where the pointer was lifted', () => {
    const stroke = startStroke(sample(0, 0))
    for (let x = 5; x <= 100; x += 5) stroke.add(sample(x, x))
    expect(stroke.end().at(-1)?.to).toEqual({ x: 100, y: 100 })
  })

  it('ignores moves shorter than the minimum distance', () => {
    const stroke = startStroke(sample(50, 50))
    expect(stroke.add(sample(50 + MIN_DISTANCE / 2, 50))).toEqual([])
    expect(stroke.add(sample(50, 50 + MIN_DISTANCE / 2))).toEqual([])
  })

  it('draws nothing more on a tap that does not move', () => {
    expect(startStroke(sample(50, 50)).end()).toEqual([])
  })

  it('makes a pen line wider as pressure grows', () => {
    const stroke = startStroke(sample(0, 0, 0.1, 'pen'))
    const widths = Array.from({ length: 20 }, (_, index) =>
      stroke.add(sample((index + 1) * 5, 0, 0.1 + index * 0.045, 'pen'))[0].width,
    )
    expect(widths.at(-1)).toBeGreaterThan(widths[0])
  })
})

describe('widthFor', () => {
  it('keeps a fixed width for mouse and touch, whatever they report as pressure', () => {
    expect(widthFor({ pointerType: 'mouse', pressure: 0.9 })).toBe(LINE_WIDTH)
    expect(widthFor({ pointerType: 'touch', pressure: 0.1 })).toBe(LINE_WIDTH)
  })

  it('follows pen pressure between half and one and a half times the normal width', () => {
    expect(widthFor({ pointerType: 'pen', pressure: 0.5 })).toBe(LINE_WIDTH)
    expect(widthFor({ pointerType: 'pen', pressure: 1 })).toBe(LINE_WIDTH * 1.5)
    expect(widthFor({ pointerType: 'pen', pressure: 0.01 })).toBeCloseTo(LINE_WIDTH * 0.51)
    expect(widthFor({ pointerType: 'pen', pressure: 0.2 })).toBeLessThan(widthFor({ pointerType: 'pen', pressure: 0.8 }))
  })

  it('uses the normal width for a pen that reports no pressure', () => {
    expect(widthFor({ pointerType: 'pen', pressure: 0 })).toBe(LINE_WIDTH)
  })
})
