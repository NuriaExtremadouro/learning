import { useNavigate, useParams } from 'react-router'
import { getVocabularyGroup } from '../../shared/content'
import { useProgressActions } from '../../shared/db'
import { t } from '../../shared/i18n'
import { MessagePage } from '../../shared/ui'
import { StudySession } from './StudySession'

export function VocabularyStudyPage() {
  const { groupId = '' } = useParams()
  const group = getVocabularyGroup(groupId)
  const { setWordLearned } = useProgressActions()
  const navigate = useNavigate()

  if (!group) {
    return (
      <MessagePage back={{ to: '/vocabulary', label: t.vocabulary.backToList }} icon="🧐" title={t.vocabulary.notFoundTitle}>
        {t.vocabulary.notFoundBody}
      </MessagePage>
    )
  }

  const back = { to: `/vocabulary/${group.id}`, label: t.vocabulary.backToGroup }
  return (
    <StudySession
      words={group.words}
      back={back}
      // "Necesito estudiarla" sets the word back to not learned, so the checkbox matches the last answer.
      onMark={(word, learned) => setWordLearned(word.id, learned)}
      onFinish={() => navigate(back.to)}
    />
  )
}
