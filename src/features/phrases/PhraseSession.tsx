import { useState } from 'react'
import { localize, t } from '../../shared/i18n'
import { Button, Card, SessionHeader, useFocusAfterChange } from '../../shared/ui'
import { buildPhraseQuestions, cleanSentence } from './phraseQuestions'

type PhraseSessionProps = {
  /** At least one sentence. The session is built once when it starts. */
  set: SentenceSet
  back: { to: string; label: string }
  /** Called by "Terminar" on the last sentence. */
  onFinish: () => void
}

const pieceClasses =
  'inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border-2 border-coral-100 bg-surface px-3 py-1 text-xl font-medium transition-colors hover:bg-coral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600'

// Notebook lines: a thin 1px line at the bottom of every 3.5rem row, inset 1rem from each side.
// Each row of placed pieces sits on one line.
const linedArea =
  'flex min-h-42 flex-wrap content-start gap-x-2 rounded-2xl bg-surface px-4 shadow-soft bg-repeat-y bg-[position:1rem_0] bg-[length:calc(100%-2rem)_3.5rem] bg-[linear-gradient(to_bottom,transparent_calc(100%-1px),var(--color-line)_calc(100%-1px))]'

/**
 * Sentence-building session (grammar-phrases), shared by the Course and the Grammar section.
 * The user taps pieces into the lined area and compares with a suggested translation. No verdict, nothing stored.
 */
export function PhraseSession({ set, back, onFinish }: PhraseSessionProps) {
  const [questions] = useState(() => buildPhraseQuestions(set))
  const [index, setIndex] = useState(0)
  /** Ids of the placed pieces, in the order they were tapped. */
  const [placed, setPlaced] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const top = useFocusAfterChange<HTMLDivElement>([index, checked])

  const question = questions[index]
  const isLast = index === questions.length - 1
  const byId = new Map(question.pieces.map((piece) => [piece.id, piece]))
  const placedPieces = placed.map((id) => byId.get(id)!)
  const available = question.pieces.filter((piece) => !placed.includes(piece.id))

  function place(id: number) {
    setPlaced((current) => [...current, id])
  }

  function remove(id: number) {
    setPlaced((current) => current.filter((item) => item !== id))
  }

  function check() {
    top.requestFocus()
    setChecked(true)
  }

  function next() {
    if (isLast) {
      onFinish()
      return
    }
    top.requestFocus()
    setIndex((current) => current + 1)
    setPlaced([])
    setChecked(false)
  }

  return (
    <>
      <SessionHeader
        back={back}
        current={index + 1}
        total={questions.length}
        progressLabel={t.phrases.progress(index + 1, questions.length)}
      />

      <div key={`${index}-${checked}`} className="space-y-5 motion-safe:animate-card-in">
        <div ref={top.ref} tabIndex={-1} className="space-y-1 rounded-xl text-center outline-none">
          <p className="text-sm font-medium text-ink-soft">{checked ? t.phrases.compare : t.phrases.prompt}</p>
          <h1 className="text-2xl font-bold">{localize(question.sentence.meaning)}</h1>
        </div>

        {checked ? (
          <Card className="space-y-5 text-center">
            <div className="space-y-1">
              <p className="text-sm font-medium text-ink-soft">{t.phrases.yourAnswer}</p>
              <p lang="ja" className="text-2xl font-medium">
                {placedPieces.map((piece) => piece.text).join('')}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-ink-soft">{t.phrases.correctAnswer}</p>
              <p lang="ja" className="text-3xl font-medium">
                {cleanSentence(question.sentence.kanji)}
              </p>
              <p lang="ja" className="text-lg text-ink-soft">
                {question.sentence.kana}
              </p>
            </div>
            <p className="text-xs text-ink-soft">{t.phrases.disclaimer}</p>
          </Card>
        ) : (
          <>
            <ol aria-label={t.phrases.placedLabel} className={linedArea}>
              {placedPieces.map((piece) => (
                <li key={piece.id} className="flex h-14 items-center">
                  <button type="button" lang="ja" onClick={() => remove(piece.id)} className={pieceClasses}>
                    {piece.text}
                  </button>
                </li>
              ))}
            </ol>
            <ul aria-label={t.phrases.piecesLabel} className="flex min-h-11 flex-wrap justify-center gap-2">
              {available.map((piece) => (
                <li key={piece.id}>
                  <button type="button" lang="ja" onClick={() => place(piece.id)} className={pieceClasses}>
                    {piece.text}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {checked ? (
          <Button onClick={next}>{isLast ? t.phrases.finish : t.phrases.next}</Button>
        ) : (
          <Button onClick={check} disabled={placed.length === 0}>
            {t.phrases.check}
          </Button>
        )}
      </div>
    </>
  )
}
