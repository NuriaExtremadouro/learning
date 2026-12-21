import { useReducer, useRef, useState } from 'react'
import type { Word } from '../../../content/types'
import { localize, t } from '../../shared/i18n'
import { Button, Card, JapaneseWord, SessionHeader, useFocusAfterChange } from '../../shared/ui'
import { shuffle } from '../../shared/utils/shuffle'
import { CharacterTile } from '../drawing/CharacterTile'
import { DrawingCanvas, type DrawingCanvasHandle } from '../drawing/DrawingCanvas'
import { initialPracticeState, practiceReducer } from './practiceReducer'

type PracticeSessionProps = {
  /** At least one word. Shuffled once when the session starts. */
  words: Word[]
  back: { to: string; label: string }
  /** Called after the last word. */
  onFinish: () => void
}

/** Free-hand writing session shared by the Vocabulary and Course sections. The user judges their own writing. */
export function PracticeSession({ words, back, onFinish }: PracticeSessionProps) {
  const [queue] = useState(() => shuffle(words))
  const [state, dispatch] = useReducer(practiceReducer, initialPracticeState)
  const [hasDrawing, setHasDrawing] = useState(false)
  const canvas = useRef<DrawingCanvasHandle>(null)
  const focus = useFocusAfterChange<HTMLDivElement>([state.index, state.phase])

  const word = queue[state.index]
  const isLast = state.index === queue.length - 1
  const revealed = state.phase === 'revealed'

  function drawNext() {
    const src = canvas.current?.toDataURL()
    if (!src) return
    dispatch({ type: 'drawNext', src })
    canvas.current?.clear()
  }

  function done() {
    // Whatever is still on the canvas counts as the last character.
    const pendingSrc = hasDrawing ? canvas.current?.toDataURL() : undefined
    setHasDrawing(false)
    focus.requestFocus()
    dispatch({ type: 'done', pendingSrc })
  }

  function nextWord() {
    if (isLast) {
      onFinish()
      return
    }
    focus.requestFocus()
    dispatch({ type: 'nextWord' })
  }

  return (
    <>
      <SessionHeader
        back={back}
        current={state.index + 1}
        total={queue.length}
        progressLabel={t.practice.progress(state.index + 1, queue.length)}
      />

      <Card className="text-center">
        <div ref={focus.ref} tabIndex={-1} className="space-y-4 rounded-xl outline-none">
          <div>
            <p className="text-sm font-medium text-ink-soft">{t.practice.prompt}</p>
            <h1 className="text-3xl font-bold">{localize(word.meaning)}</h1>
          </div>
          {revealed && (
            <div className="motion-safe:animate-card-in">
              <JapaneseWord word={word} />
            </div>
          )}
        </div>
      </Card>

      {revealed ? (
        <>
          <div className="mt-6">
            <Button onClick={nextWord}>{isLast ? t.practice.finish : t.practice.nextWord}</Button>
          </div>
          <section aria-labelledby="your-characters" className="mt-6 space-y-3">
            <h2 id="your-characters" className="font-semibold">
              {t.practice.yourCharacters}
            </h2>
            {state.previews.length > 0 ? (
              <ol className="flex flex-wrap gap-3">
                {state.previews.map((preview, position) => (
                  <li key={preview.id}>
                    <CharacterTile src={preview.src} label={t.practice.characterLabel(position + 1)} size="large" />
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-ink-soft">{t.practice.nothingDrawn}</p>
            )}
          </section>
        </>
      ) : (
        <>
          <div className="mx-auto mt-6 w-full max-w-80">
            <DrawingCanvas
              key={state.index}
              ref={canvas}
              label={t.practice.canvasLabel}
              onDrawingChange={setHasDrawing}
            />
          </div>
          <div className="mt-4 grid gap-3">
            <Button variant="secondary" onClick={drawNext} disabled={!hasDrawing}>
              {t.practice.drawNext}
            </Button>
            <Button onClick={done}>{t.practice.done}</Button>
            <Button variant="ghost" onClick={() => canvas.current?.clear()} disabled={!hasDrawing}>
              {t.practice.clear}
            </Button>
          </div>
          {state.previews.length > 0 && (
            <ol aria-label={t.practice.yourCharacters} className="mt-6 flex flex-wrap gap-4">
              {state.previews.map((preview, position) => (
                <li key={preview.id} className="relative flex flex-col items-center gap-1">
                  <CharacterTile src={preview.src} label={t.practice.characterLabel(position + 1)} size="small" />
                  <span aria-hidden="true" className="text-xs font-medium text-ink-soft">
                    {position + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'deletePreview', id: preview.id })}
                    aria-label={t.practice.deleteCharacter(position + 1)}
                    className="absolute -top-3 -right-3 flex size-9 items-center justify-center rounded-full border border-coral-100 bg-surface text-lg text-coral-700 shadow-soft hover:bg-coral-50 focus-visible:outline-2 focus-visible:outline-coral-600"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </>
  )
}
