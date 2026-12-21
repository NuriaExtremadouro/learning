import type { ReactNode } from 'react'
import { Link } from 'react-router'

type ListCardProps = {
  to: string
  children: ReactNode
  /** Small extra info on the right, e.g. a progress count. */
  meta?: ReactNode
}

/** A tappable row that navigates somewhere. */
export function ListCard({ to, children, meta }: ListCardProps) {
  return (
    <Link
      to={to}
      className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-surface px-5 py-4 shadow-soft transition hover:-translate-y-0.5 hover:bg-coral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600"
    >
      <span className="font-medium">{children}</span>
      <span className="flex shrink-0 items-center gap-3">
        {meta && <span className="text-sm text-ink-soft">{meta}</span>}
        <span aria-hidden="true" className="text-xl text-coral-300">
          ›
        </span>
      </span>
    </Link>
  )
}
