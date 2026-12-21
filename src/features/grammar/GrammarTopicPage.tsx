import { useParams } from 'react-router'
import { getGrammarTopic } from '../../shared/content'
import { t } from '../../shared/i18n'
import { Card, LevelBadge, Markdown, MessagePage, PageHeader, SoonActions } from '../../shared/ui'

const back = { to: '/grammar', label: t.grammar.backToList }

export function GrammarTopicPage() {
  const { topicId = '' } = useParams()
  const topic = getGrammarTopic(topicId)

  if (!topic) {
    return (
      <MessagePage back={back} icon="🧐" title={t.grammar.notFoundTitle}>
        {t.grammar.notFoundBody}
      </MessagePage>
    )
  }

  return (
    <>
      <PageHeader back={back} />
      <Card>
        <div className="mb-4">
          <LevelBadge level={topic.level} />
        </div>
        <Markdown>{topic.markdown}</Markdown>
      </Card>
      {/* Practice is not built yet (future grammar exercises). */}
      <SoonActions actions={[{ label: t.grammar.practice }]} hint={t.grammar.practiceSoon} />
    </>
  )
}
