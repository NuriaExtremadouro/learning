/** What a word looks like in Japanese: kanji if it has them, otherwise kana. */
export function japaneseText(word: Pick<Word, 'kana' | 'kanji'>): string {
  return word.kanji || word.kana
}
