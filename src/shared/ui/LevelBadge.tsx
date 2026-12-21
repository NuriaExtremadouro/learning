import type { Level } from '../../../content/types'
import { t } from '../i18n'

const colors: Record<Level, string> = {
  N5: 'bg-n5-bg text-n5-fg',
  N4: 'bg-n4-bg text-n4-fg',
  N3: 'bg-n3-bg text-n3-fg',
  N2: 'bg-n2-bg text-n2-fg',
  N1: 'bg-n1-bg text-n1-fg',
}

export function LevelBadge({ level }: { level: Level }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-bold ${colors[level]}`}
      aria-label={t.common.level(level)}
    >
      {level}
    </span>
  )
}
