import { getGrammarTopicsByLevel } from '../../shared/content'
import { localize, t } from '../../shared/i18n'
import { LevelBadge, ListCard, PageHeader } from '../../shared/ui'

export function GrammarListPage() {
  const groups = getGrammarTopicsByLevel()

  return (
    <>
      <PageHeader title={t.sections.grammar} description={t.grammar.intro} />
      <div className="space-y-8">
        {groups.map((group) => (
          <section key={group.level} aria-labelledby={`level-${group.level}`} className="space-y-3">
            <h2 id={`level-${group.level}`}>
              <LevelBadge level={group.level} />
            </h2>
            <ul className="space-y-3">
              {group.items.map((topic) => (
                <li key={topic.id}>
                  <ListCard to={`/grammar/${topic.id}`}>{localize(topic.title)}</ListCard>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
