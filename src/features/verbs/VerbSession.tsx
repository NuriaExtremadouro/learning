import { useState, type FormEvent } from 'react'
import { localize, t } from '../../shared/i18n'
import { Button, Card, JapaneseWord, SessionHeader, useFocusAfterChange } from '../../shared/ui'
import { japaneseText } from '../../shared/utils/japaneseText'
import { checkVerbAnswer } from './verbQuestions'

type VerbSessionProps = {
  /** Built once when the session starts (see `buildVerbQuestions`). At least one. */
  questions: VerbQuestion[]
  back: { to: string; label: string }
  /** Called after the last question. */
  onFinish: () => void
}

/** Conjugation session (Course only). The user types the answer; the app calculates and checks it. Stores nothing. */
export function VerbSession({ questions, back, onFinish }: VerbSessionProps) {
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [checked, setChecked] = useState(false)
  const field = useFocusAfterChange<HTMLInputElement>([index])
  const result = useFocusAfterChange<HTMLDivElement>([checked])

  const question = questions[index]
  const isLast = index === questions.length - 1
  const given = input.trim()
  const isCorrect = checkVerbAnswer(input, question.answer)

  function check(event: FormEvent) {
    event.preventDefault()
    result.requestFocus()
    setChecked(true)
  }

  function next() {
    if (isLast) {
      onFinish()
      return
    }
    field.requestFocus()
    setIndex((current) => current + 1)
    setInput('')
    setChecked(false)
  }

  return (
    <>
      <SessionHeader
        back={back}
        current={index + 1}
        total={questions.length}
        progressLabel={t.verbs.progress(index + 1, questions.length)}
      />

      <Card key={index} className="space-y-5 text-center motion-safe:animate-card-in">
        <h1 className="text-lg leading-relaxed">
          {t.verbs.promptStart}{' '}
          <span lang="ja" className="text-2xl font-bold">
            {japaneseText(question.verb)}
          </span>{' '}
          {t.verbs.promptEnd(localize(question.verb.meaning), localize(question.form.label))}
        </h1>

        {checked ? (
          <div className="motion-safe:animate-card-in">
            <JapaneseWord word={question.answer} />
          </div>
        ) : (
          <form onSubmit={check} className="space-y-4">
            <input
              ref={field.ref}
              lang="ja"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              aria-label={t.verbs.answerLabel}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              className="min-h-14 w-full rounded-2xl border-2 border-line bg-cream px-4 py-3 text-center text-2xl focus-visible:border-coral-300 focus-visible:outline-none"
            />
            <Button type="submit">{t.verbs.check}</Button>
          </form>
        )}
      </Card>

      {checked && (
        <div ref={result.ref} tabIndex={-1} className="mt-6 space-y-4 rounded-xl text-center outline-none">
          <div role="status" className="space-y-1">
            <p className={`text-xl font-bold ${isCorrect ? 'text-n5-fg' : 'text-error-600'}`}>
              {isCorrect ? t.verbs.correct : t.verbs.wrong}
            </p>
            {!isCorrect && (
              <p className="text-ink-soft">
                {given === '' ? (
                  t.verbs.noAnswer
                ) : (
                  <>
                    {t.verbs.yourAnswer}{' '}
                    <span lang="ja" className="font-semibold text-ink">
                      {given}
                    </span>
                  </>
                )}
              </p>
            )}
          </div>
          <Button onClick={next}>{isLast ? t.verbs.finish : t.verbs.next}</Button>
        </div>
      )}
    </>
  )
}
