import { useState } from 'react'
import { localize, t } from '../../shared/i18n'
import { Button, Card, SessionHeader, useFocusAfterChange } from '../../shared/ui'
import { japaneseText } from '../../shared/utils/japaneseText'
import { buildMatchQuestions } from './matchQuestions'

type MatchSessionProps = {
  /** The words asked, at least one. Shuffled once when the session starts. */
  words: Word[]
  /** Where wrong options come from. Defaults to `words`. */
  pool?: Word[]
  back: { to: string; label: string }
  /** Called after the last word. */
  onFinish: () => void
}

const optionBase =
  'flex min-h-14 w-full items-center justify-center rounded-2xl border-2 px-4 py-3 text-center font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600'

function optionClasses(answered: boolean, isRight: boolean, isChosen: boolean) {
  if (!answered) return `${optionBase} border-line bg-surface hover:border-coral-100 hover:bg-coral-50`
  if (isRight) return `${optionBase} border-mint-400 bg-mint-100 text-n5-fg`
  if (isChosen) return `${optionBase} border-error-600 bg-error-100 text-error-600`
  return `${optionBase} border-line bg-surface opacity-60`
}

/** Multiple-choice translation session shared by the Vocabulary and Course sections. Stores nothing. */
export function MatchSession({ words, pool, back, onFinish }: MatchSessionProps) {
  // Built once: languages and options stay the same for the whole session.
  const [questions] = useState(() => buildMatchQuestions(words, pool))
  const [index, setIndex] = useState(0)
  const [chosenId, setChosenId] = useState<string | null>(null)
  const result = useFocusAfterChange<HTMLDivElement>([chosenId])
  const top = useFocusAfterChange<HTMLDivElement>([index])

  const question = questions[index]
  const isLast = index === questions.length - 1
  const answered = chosenId !== null
  const isCorrect = chosenId === question.word.id
  const askedInJapanese = question.language === 'ja'

  function choose(id: string) {
    if (answered) return
    result.requestFocus()
    setChosenId(id)
  }

  function next() {
    if (isLast) {
      onFinish()
      return
    }
    top.requestFocus()
    setIndex((current) => current + 1)
    setChosenId(null)
  }

  return (
    <>
      <SessionHeader
        back={back}
        current={index + 1}
        total={questions.length}
        progressLabel={t.match.progress(index + 1, questions.length)}
      />

      <Card key={index} className="text-center motion-safe:animate-card-in">
        <div ref={top.ref} tabIndex={-1} className="space-y-2 rounded-xl outline-none">
          {askedInJapanese ? (
            <h1 lang="ja" className="text-5xl leading-tight font-medium">
              {japaneseText(question.word)}
            </h1>
          ) : (
            <h1 className="text-3xl font-bold">{localize(question.word.meaning)}</h1>
          )}
          <p className="text-sm font-medium text-ink-soft">{t.match.prompt}</p>
        </div>
      </Card>

      <ul className="mt-4 grid gap-3">
        {question.options.map((option) => (
          <li key={option.id}>
            <button
              type="button"
              disabled={answered}
              onClick={() => choose(option.id)}
              className={optionClasses(answered, option.id === question.word.id, option.id === chosenId)}
            >
              {askedInJapanese ? (
                localize(option.meaning)
              ) : (
                <span lang="ja" className="text-2xl font-medium">
                  {japaneseText(option)}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      {answered && (
        <div ref={result.ref} tabIndex={-1} className="mt-6 space-y-4 rounded-xl text-center outline-none">
          <p role="status" className={`text-xl font-bold ${isCorrect ? 'text-n5-fg' : 'text-error-600'}`}>
            {isCorrect ? t.match.correct : t.match.wrong}
          </p>
          <Button onClick={next}>{isLast ? t.match.finish : t.match.nextWord}</Button>
        </div>
      )}
    </>
  )
}
