import { useId } from 'react'
import { Button } from './Button'

type SoonActionsProps = {
  actions: { label: string; variant?: 'primary' | 'secondary' }[]
  hint: string
}

/** Buttons for features that are not built yet: shown disabled, with a hint explaining why. */
export function SoonActions({ actions, hint }: SoonActionsProps) {
  const hintId = useId()
  return (
    <div className="mt-6 space-y-3 text-center">
      {actions.map((action) => (
        <Button key={action.label} variant={action.variant} disabled aria-describedby={hintId}>
          {action.label}
        </Button>
      ))}
      <p id={hintId} className="text-sm text-ink-soft">
        {hint}
      </p>
    </div>
  )
}
