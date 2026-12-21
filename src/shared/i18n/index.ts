import type { LocalizedText } from '../../../content/types'
import { es, type Messages } from './es'

/** The only language for now (docs/DECISIONS.md D7, D8). */
export const LANG: keyof LocalizedText = 'es'

/** UI strings. Add an `en` dictionary with the same `Messages` shape to support English. */
export const t: Messages = es

/** Picks the current language from content text, falling back to Spanish. */
export function localize(text: LocalizedText): string {
  return text[LANG] ?? text.es
}
