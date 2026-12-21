import type { VocabularyGroup } from '../../shared/content'
import { getVocabularyGroups } from '../../shared/content'
import { useLearnedCount } from '../../shared/db'
import { localize, t } from '../../shared/i18n'
import { LevelBadge, ListCard, PageHeader } from '../../shared/ui'

function GroupCard({ group }: { group: VocabularyGroup }) {
  const total = group.words.length
  const learned = useLearnedCount(group.words.map((word) => word.id))
  return (
    <ListCard
      to={`/vocabulary/${group.id}`}
      meta={
        <>
          <span aria-hidden="true">{t.vocabulary.learnedCount(learned, total)}</span>
          <span className="sr-only">{`, ${t.vocabulary.learnedCountLabel(learned, total)}`}</span>
        </>
      }
    >
      {localize(group.tag.title)}
    </ListCard>
  )
}

export function VocabularyListPage() {
  const levels = getVocabularyGroups()

  return (
    <>
      <PageHeader title={t.sections.vocabulary} description={t.vocabulary.intro} />
      <div className="space-y-8">
        {levels.map((level) => (
          <section key={level.level} aria-labelledby={`level-${level.level}`} className="space-y-3">
            <h2 id={`level-${level.level}`}>
              <LevelBadge level={level.level} />
            </h2>
            <ul className="space-y-3">
              {level.items.map((group) => (
                <li key={group.id}>
                  <GroupCard group={group} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
