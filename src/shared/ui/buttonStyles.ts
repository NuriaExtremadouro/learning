export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-coral-600 text-white hover:bg-coral-700 shadow-soft',
  secondary: 'bg-surface text-coral-700 border border-coral-100 hover:bg-coral-50',
  ghost: 'text-ink-soft hover:bg-coral-50 hover:text-coral-700',
}

/** Shared by `Button` and `ButtonLink`, so links and buttons look the same. */
export function buttonClasses(variant: ButtonVariant = 'primary', className = '') {
  return `inline-flex min-h-11 w-full items-center justify-center rounded-2xl px-5 py-3 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`
}
