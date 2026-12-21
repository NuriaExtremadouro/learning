import type { ReactNode } from 'react'
import { Link } from 'react-router'

type PageHeaderProps = {
  title?: ReactNode
  description?: ReactNode
  back?: { to: string; label: string }
}

export function PageHeader({ title, description, back }: PageHeaderProps) {
  return (
    <header className="mb-6 space-y-2">
      {back && (
        <Link
          to={back.to}
          className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-xl px-2 font-medium text-coral-700 hover:bg-coral-50"
        >
          <span aria-hidden="true">←</span> {back.label}
        </Link>
      )}
      {title && <h1 className="text-2xl font-bold">{title}</h1>}
      {description && <p className="text-ink-soft">{description}</p>}
    </header>
  )
}
