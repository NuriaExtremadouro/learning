import { PageHeader } from './PageHeader'

type SessionHeaderProps = {
  back: { to: string; label: string }
  /** 1-based position. */
  current: number
  total: number
  /** e.g. "Tarjeta 3 de 8". */
  progressLabel: string
}

/** Top of a Study, Write or Match session: back link, position and a progress bar. */
export function SessionHeader({ back, current, total, progressLabel }: SessionHeaderProps) {
  return (
    <div className="mb-6">
      <PageHeader back={back} />
      <div className="-mt-3 space-y-2">
        <p className="text-sm font-medium text-ink-soft">{progressLabel}</p>
        <div
          role="progressbar"
          aria-label={progressLabel}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={current}
          className="h-2 overflow-hidden rounded-full bg-coral-50"
        >
          <div
            className="h-full rounded-full bg-coral-300 transition-[width] duration-300"
            style={{ width: `${(current / total) * 100}%` }}
          />
        </div>
      </div>
    </div>
  )
}
