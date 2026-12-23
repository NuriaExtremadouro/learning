import { localize } from '../../shared/i18n'
import { shuffle } from '../../shared/utils/shuffle'

/** Most options a question shows: the correct one and up to three wrong ones. */
export const OPTION_COUNT = 4

/** What a word looks like in Japanese: kanji if it has them, otherwise kana. */
export function japaneseText(word: Word): string {
  return word.kanji || word.kana
}

function sharesJapanese(a: Word, b: Word): boolean {
  return a.kana === b.kana || (!!a.kanji && a.kanji === b.kanji)
}

function sameMeaning(a: Word, b: Word): boolean {
  return localize(a.meaning) === localize(b.meaning)
}

/**
 * Picks up to three wrong options that can't also be read as a right answer (spec: vocabulary-match).
 * - Never a word that shares kanji, kana or meaning with the question word.
 * - Japanese options (Spanish question): no two options share kanji or kana.
 * - Spanish options (Japanese question): no two options share a meaning.
 * Shows fewer options when the pool runs out; nothing is repeated.
 */
function pickWrongOptions(word: Word, language: MatchLanguage, pool: readonly Word[], random: () => number): Word[] {
  const clash = language === 'es' ? sharesJapanese : sameMeaning
  const picked: Word[] = []
  for (const candidate of shuffle(pool, random)) {
    if (picked.length === OPTION_COUNT - 1) break
    if (candidate.id === word.id || sharesJapanese(candidate, word) || sameMeaning(candidate, word)) continue
    if (picked.some((other) => other.id === candidate.id || clash(other, candidate))) continue
    picked.push(candidate)
  }
  return picked
}

/**
 * Builds a whole Match session up front: questions in random order, each in a random language,
 * with its options shuffled. `pool` is where wrong options come from (the whole group, even when
 * `words` is only the unlearned ones). Pass `random` to make it deterministic in tests.
 */
export function buildMatchQuestions(
  words: readonly Word[],
  pool: readonly Word[] = words,
  random: () => number = Math.random,
): MatchQuestion[] {
  return shuffle(words, random).map((word) => {
    const language: MatchLanguage = random() < 0.5 ? 'es' : 'ja'
    const options = shuffle([word, ...pickWrongOptions(word, language, pool, random)], random)
    return { word, language, options }
  })
}
