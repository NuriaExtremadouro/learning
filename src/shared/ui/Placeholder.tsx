import type { ReactNode } from 'react'
import { Card } from './Card'

type PlaceholderProps = {
  icon: string
  title: ReactNode
  children?: ReactNode
}

/** Friendly empty state for screens that are not built yet or have nothing to show. */
export function Placeholder({ icon, title, children }: PlaceholderProps) {
  return (
    <Card className="flex flex-col items-center gap-3 py-10 text-center">
      <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-mint-100 text-3xl">
        {icon}
      </span>
      <h2 className="text-lg font-bold">{title}</h2>
      {children && <div className="max-w-sm text-ink-soft">{children}</div>}
    </Card>
  )
}
