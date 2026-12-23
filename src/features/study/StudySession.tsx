import { useState } from 'react'
import { localize, t } from '../../shared/i18n'
import { Button, Card, JapaneseWord, SessionHeader, useFocusAfterChange } from '../../shared/ui'
import { shuffle } from '../../shared/utils/shuffle'

type StudySessionProps = {
  /** At least one word. Shuffled once when the session starts. */
  words: Word[]
  back: { to: string; label: string }
  /**
   * Called by "Aprendida" / "Necesito estudiarla". Leave out to store nothing (Course): the card then has
   * no such buttons, and "Saltar" reads "Siguiente".
   */
  onMark?: (word: Word, learned: boolean) => void
  /** Called after the last card. */
  onFinish: () => void
}

/** Flashcard session shared by the Vocabulary and Course sections. */
export function StudySession({ words, back, onMark, onFinish }: StudySessionProps) {
  const [cards] = useState(() => shuffle(words))
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const focus = useFocusAfterChange<HTMLDivElement>([index, flipped])

  const word = cards[index]
  const isLast = index === cards.length - 1
  const meaning = localize(word.meaning)
  // Only the Vocabulary section tracks learned words, so only it gets the learned buttons.
  const canMark = onMark !== undefined

  function next() {
    if (isLast) {
      onFinish()
      return
    }
    focus.requestFocus()
    setIndex((current) => current + 1)
    setFlipped(false)
  }

  function flip() {
    focus.requestFocus()
    setFlipped(true)
  }

  function mark(learned: boolean) {
    onMark?.(word, learned)
    next()
  }

  return (
    <>
      <SessionHeader
        back={back}
        current={index + 1}
        total={cards.length}
        progressLabel={t.study.progress(index + 1, cards.length)}
      />
      <Card key={`${index}-${flipped}`} className="flex min-h-80 flex-col items-center gap-6 text-center motion-safe:animate-card-in">
        <div
          ref={focus.ref}
          tabIndex={-1}
          className="flex flex-1 flex-col items-center justify-center gap-4 rounded-xl outline-none"
        >
          {flipped ? (
            <>
              <p className="text-xl font-semibold text-ink-soft">{meaning}</p>
              <JapaneseWord word={word} />
            </>
          ) : (
            <h1 className="text-3xl font-bold">{meaning}</h1>
          )}
        </div>
        {!flipped && <Button onClick={flip}>{t.study.flip}</Button>}
        {flipped && canMark && (
          <div className="grid w-full gap-3">
            <Button onClick={() => mark(true)}>{t.study.learned}</Button>
            <Button variant="secondary" onClick={() => mark(false)}>
              {t.study.needsStudy}
            </Button>
          </div>
        )}
      </Card>
      <div className="mt-4">
        <Button variant="ghost" onClick={next}>
          {isLast ? t.study.finish : canMark ? t.study.skip : t.study.next}
        </Button>
      </div>
    </>
  )
}
