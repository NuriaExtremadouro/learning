import type { ReactNode } from 'react'
import { Link } from 'react-router'

type ListCardProps = {
  to: string
  children: ReactNode
}

/** A tappable row that navigates somewhere. */
export function ListCard({ to, children }: ListCardProps) {
  return (
    <Link
      to={to}
      className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-surface px-5 py-4 shadow-soft transition hover:-translate-y-0.5 hover:bg-coral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600"
    >
      <span className="font-medium">{children}</span>
      <span aria-hidden="true" className="text-xl text-coral-300">
        ›
      </span>
    </Link>
  )
}
