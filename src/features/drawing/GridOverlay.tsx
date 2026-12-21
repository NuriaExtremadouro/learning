/** The four-square guide (one vertical and one horizontal dashed line). Visual only, never saved in drawings. */
export function GridOverlay() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 size-full">
      {[
        { x1: 50, y1: 0, x2: 50, y2: 100 },
        { x1: 0, y1: 50, x2: 100, y2: 50 },
      ].map((line) => (
        <line
          key={`${line.x1}-${line.y1}`}
          {...line}
          stroke="#e8d3c0"
          strokeWidth={1.5}
          strokeDasharray="6 5"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}
