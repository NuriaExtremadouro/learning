import { GridOverlay } from './GridOverlay'

type CharacterTileProps = {
  src: string
  label: string
  size: 'small' | 'large'
}

/** A saved drawing shown on the same white square and grid as the canvas. */
export function CharacterTile({ src, label, size }: CharacterTileProps) {
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-xl border-2 border-line bg-white ${size === 'small' ? 'w-16' : 'w-28'}`}
    >
      <GridOverlay />
      <img src={src} alt={label} className="absolute inset-0 size-full" />
    </div>
  )
}
