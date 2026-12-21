import { useNavigate, useParams } from 'react-router'
import { getCourseLesson } from '../../shared/content'
import { useProgressActions } from '../../shared/db'
import { t } from '../../shared/i18n'
import { Button, Card, Markdown, PageHeader, Placeholder } from '../../shared/ui'

const back = { to: '/course', label: t.course.backToList }

export function CourseLessonPage() {
  const { entryId = '' } = useParams()
  const lesson = getCourseLesson(entryId)
  const { setEntryCompleted } = useProgressActions()
  const navigate = useNavigate()

  if (!lesson) {
    return (
      <>
        <PageHeader back={back} />
        <Placeholder icon="🧐" title={t.course.notFoundTitle}>
          {t.course.notFoundBody}
        </Placeholder>
      </>
    )
  }

  function complete() {
    setEntryCompleted(entryId, true)
    navigate('/course')
  }

  return (
    <>
      <PageHeader back={back} />
      <Card>
        <Markdown>{lesson.markdown}</Markdown>
      </Card>
      <div className="mt-6">
        <Button onClick={complete}>{t.course.complete}</Button>
      </div>
    </>
  )
}
