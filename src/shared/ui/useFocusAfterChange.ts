import { useEffect, useRef } from 'react'

/**
 * Moves focus to `ref` after an action replaced the focused button (flip, done, next...),
 * so keyboard and screen reader users don't lose their place. Call `requestFocus()` in the handler.
 */
export function useFocusAfterChange<T extends HTMLElement>(deps: unknown[]) {
  const ref = useRef<T>(null)
  const pending = useRef(false)

  useEffect(() => {
    if (!pending.current) return
    pending.current = false
    ref.current?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return {
    ref,
    requestFocus: () => {
      pending.current = true
    },
  }
}
