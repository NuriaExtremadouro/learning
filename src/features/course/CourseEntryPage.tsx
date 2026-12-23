import { useNavigate, useParams } from 'react-router'
import { getCourseEntry, getMarkdown, getWordSet } from '../../shared/content'
import { useProgressActions } from '../../shared/db'
import { t } from '../../shared/i18n'
import { Button, Card, Markdown, MessagePage, PageHeader } from '../../shared/ui'
import { WriteSession } from '../write/WriteSession'
import { MatchSession } from '../match/MatchSession'
import { StudySession } from '../study/StudySession'

const back = { to: '/course', label: t.course.backToList }

/** `/course/:entryId`: a lesson, or a study, write or match session, depending on the entry type. */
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

  const words = getWordSet(entry.wordSetId)?.words ?? []
  if (words.length === 0) {
    return (
      <MessagePage back={back} icon="🌱" title={t.session.emptyTitle}>
        {t.session.emptyBody}
      </MessagePage>
    )
  }

  switch (entry.type) {
    case 'vocabulary-study':
      return <StudySession words={words} back={back} onFinish={complete} />
    case 'vocabulary-write':
      return <WriteSession words={words} back={back} onFinish={complete} />
    case 'vocabulary-match':
      return <MatchSession words={words} back={back} onFinish={complete} />
  }
}
