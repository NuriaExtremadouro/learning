import { useNavigate, useParams } from 'react-router'
import { getGrammarSentenceSet, getGrammarTopic } from '../../shared/content'
import { t } from '../../shared/i18n'
import { MessagePage } from '../../shared/ui'
import { PhraseSession } from './PhraseSession'

/** `/grammar/:topicId/phrases`: the topic's sentence-building exercise. Grammar topics store nothing (D5). */
export function GrammarPhrasesPage() {
  const { topicId = '' } = useParams()
  const topic = getGrammarTopic(topicId)
  const set = topic?.sentenceSetId ? getGrammarSentenceSet(topic.sentenceSetId) : undefined
  const navigate = useNavigate()

  if (!topic || !set || set.sentences.length === 0) {
    return (
      <MessagePage back={{ to: '/grammar', label: t.grammar.backToList }} icon="🧐" title={t.grammar.notFoundTitle}>
        {t.grammar.notFoundBody}
      </MessagePage>
    )
  }

  const back = { to: `/grammar/${topic.id}`, label: t.grammar.backToTopic }
  return <PhraseSession set={set} back={back} onFinish={() => navigate(back.to)} />
}
