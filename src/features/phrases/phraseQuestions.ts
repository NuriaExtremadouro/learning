import { shuffle } from '../../shared/utils/shuffle'

/** Fewest and most fillers mixed into a sentence (fewer if the set runs out). */
export const MIN_FILLERS = 2
export const MAX_FILLERS = 4

/** The correct pieces: the kanji sentence split at each `|`. */
export function splitPieces(kanji: string): string[] {
  return kanji.split('|')
}

/** The sentence as shown to the user, without the `|` dividers. */
export function cleanSentence(kanji: string): string {
  return kanji.replaceAll('|', '')
}

/** 2 to 4 random fillers, never identical to a correct piece and never repeated. Fewer if there aren't enough. */
function pickFillers(correct: string[], fillers: readonly string[], random: () => number): string[] {
  const wanted = MIN_FILLERS + Math.floor(random() * (MAX_FILLERS - MIN_FILLERS + 1))
  const candidates = [...new Set(fillers)].filter((filler) => !correct.includes(filler))
  return shuffle(candidates, random).slice(0, wanted)
}

/**
 * Builds a whole session up front: `set.sentenceCount` random sentences (all of them if the set has fewer),
 * each with its correct pieces plus fillers, shuffled. Pass `random` to make it deterministic in tests.
 */
export function buildPhraseQuestions(set: SentenceSet, random: () => number = Math.random): PhraseQuestion[] {
  return shuffle(set.sentences, random)
    .slice(0, Math.max(0, set.sentenceCount))
    .map((sentence) => {
      const correct = splitPieces(sentence.kanji)
      const texts = [...correct, ...pickFillers(correct, set.fillers, random)]
      const pieces = texts.map((text, id) => ({ id, text }))
      return { sentence, pieces: shuffle(pieces, random) }
    })
}
