import { useParams } from 'react-router'
import { getGrammarTopic } from '../../shared/content'
import { t } from '../../shared/i18n'
import { Button, Card, LevelBadge, Markdown, PageHeader, Placeholder } from '../../shared/ui'

const back = { to: '/grammar', label: t.grammar.backToList }

export function GrammarTopicPage() {
  const { topicId = '' } = useParams()
  const topic = getGrammarTopic(topicId)

  if (!topic) {
    return (
      <>
        <PageHeader back={back} />
        <Placeholder icon="🧐" title={t.grammar.notFoundTitle}>
          {t.grammar.notFoundBody}
        </Placeholder>
      </>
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
      <div className="mt-6 space-y-2 text-center">
        {/* Practice is not built yet (future grammar exercises). */}
        <Button disabled aria-describedby="practice-soon">
          {t.grammar.practice}
        </Button>
        <p id="practice-soon" className="text-sm text-ink-soft">
          {t.grammar.practiceSoon}
        </p>
      </div>
    </>
  )
}
