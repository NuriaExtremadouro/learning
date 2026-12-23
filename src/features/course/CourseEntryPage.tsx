import type { ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router'
import { getCourseEntry, getCourseSentenceSet, getMarkdown, getVerbSet, getWordSet } from '../../shared/content'
import { useProgressActions } from '../../shared/db'
import { t } from '../../shared/i18n'
import { Button, Card, Markdown, MessagePage, PageHeader } from '../../shared/ui'
import { WriteSession } from '../write/WriteSession'
import { MatchSession } from '../match/MatchSession'
import { PhraseSession } from '../phrases/PhraseSession'
import { StudySession } from '../study/StudySession'
import { useVerbQuestions } from '../verbs/useVerbQuestions'
import { VerbSession } from '../verbs/VerbSession'

const back = { to: '/course', label: t.course.backToList }

/** `/course/:entryId`: a lesson, or a study, write, match, verbs or phrases session, depending on the entry type. */
export function CourseEntryPage() {
  const { entryId = '' } = useParams()
  const entry = getCourseEntry(entryId)
  const { setEntryCompleted } = useProgressActions()
  const navigate = useNavigate()

  // Finishing any Course entry marks it as completed. Course sessions never change Vocabulary state.
  function complete() {
    setEntryCompleted(entryId, true)
    navigate(back.to)
  }

  const notFound = (
    <MessagePage back={back} icon="🧐" title={t.course.notFoundTitle}>
      {t.course.notFoundBody}
    </MessagePage>
  )

  if (!entry) return notFound

  const empty = (
    <MessagePage back={back} icon="🌱" title={t.session.emptyTitle}>
      {t.session.emptyBody}
    </MessagePage>
  )

  if (entry.type === 'grammar-lesson') {
    const markdown = getMarkdown('course/lessons', entry.id)
    if (!markdown) return notFound
    return (
      <>
        <PageHeader back={back} />
        <Card>
          <Markdown>{markdown}</Markdown>
        </Card>
        <div className="mt-6">
          <Button onClick={complete}>{t.course.complete}</Button>
        </div>
      </>
    )
  }

  if (entry.type === 'grammar-phrases') {
    const set = getCourseSentenceSet(entry.sentenceSetId)
    if (!set || set.sentences.length === 0) return empty
    return <PhraseSession set={set} back={back} onFinish={complete} />
  }

  if (entry.type === 'grammar-verbs') return <VerbEntry key={entry.id} entry={entry} onFinish={complete} empty={empty} />

  const words = getWordSet(entry.wordSetId)?.words ?? []
  if (words.length === 0) return empty

  switch (entry.type) {
    case 'vocabulary-study':
      return <StudySession words={words} back={back} onFinish={complete} />
    case 'vocabulary-write':
      return <WriteSession words={words} back={back} onFinish={complete} />
    case 'vocabulary-match':
      return <MatchSession words={words} back={back} onFinish={complete} />
  }
}

type VerbEntryProps = {
  entry: Extract<CourseEntry, { type: 'grammar-verbs' }>
  onFinish: () => void
  empty: ReactNode
}

/** Its own component so the questions are built once, with a hook, when the session starts. */
function VerbEntry({ entry, onFinish, empty }: VerbEntryProps) {
  const verbs = entry.verbSetIds.flatMap((id) => getVerbSet(id)?.verbs ?? [])
  const questions = useVerbQuestions(verbs, entry.forms, entry.questionCount)
  if (questions.length === 0) return empty
  return <VerbSession questions={questions} back={back} onFinish={onFinish} />
}

