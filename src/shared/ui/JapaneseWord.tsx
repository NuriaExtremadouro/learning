import type { Word } from '../../../content/types'

/** Kanji large (strokes readable) with kana below; kana large when the word has no kanji. */
export function JapaneseWord({ word }: { word: Word }) {
  if (!word.kanji) {
    return (
      <p lang="ja" className="text-5xl leading-tight font-medium">
        {word.kana}
      </p>
    )
  }
  return (
    <div className="space-y-1">
      <p lang="ja" className="text-6xl leading-tight font-medium">
        {word.kanji}
      </p>
      <p lang="ja" className="text-xl text-ink-soft">
        {word.kana}
      </p>
    </div>
  )
}
