import { useState } from 'react'
import { getVerbRules } from '../../shared/content'
import { buildVerbQuestions } from './verbQuestions'

/** Builds the questions of a `grammar-verbs` Course entry once, when the session starts. Empty when no verb + form pair exists. */
export function useVerbQuestions(verbs: Verb[], formIds: string[], count: number): VerbQuestion[] {
  const [questions] = useState(() => buildVerbQuestions(verbs, formIds, count, getVerbRules()))
  return questions
}
