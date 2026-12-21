import { useParams } from 'react-router'
import type { VocabularyWord } from '../../../content/types'
import { getVocabularyGroup } from '../../shared/content'
import { useProgressActions, useWordLearned } from '../../shared/db'
import { localize, t } from '../../shared/i18n'
import { LevelBadge, PageHeader, Placeholder, SoonActions, StateCheckbox } from '../../shared/ui'

const back = { to: '/vocabulary', label: t.vocabulary.backToList }

function WordRow({ word }: { word: VocabularyWord }) {
  const learned = useWordLearned(word.id)
  const { setWordLearned } = useProgressActions()
  const meaning = localize(word.meaning)

  return (
    <li className="flex items-center justify-between gap-3 rounded-2xl bg-surface py-3 pr-2 pl-5 shadow-soft">
      <div className="min-w-0">
        <p className="text-lg font-semibold">{meaning}</p>
        <p lang="ja" className="text-ink-soft">
          {word.kanji ?? word.kana}
        </p>
      </div>
      <StateCheckbox
        checked={learned}
        onChange={(checked) => setWordLearned(word.id, checked)}
        label={meaning}
        checkedText={t.vocabulary.learned}
        uncheckedText={t.vocabulary.notLearned}
      />
    </li>
  )
}

export function VocabularyGroupPage() {
  const { groupId = '' } = useParams()
  const group = getVocabularyGroup(groupId)

  if (!group) {
    return (
      <>
        <PageHeader back={back} />
        <Placeholder icon="🧐" title={t.vocabulary.notFoundTitle}>
          {t.vocabulary.notFoundBody}
        </Placeholder>
      </>
    )
  }

  return (
    <>
      <PageHeader
        back={back}
        title={
          <span className="flex flex-wrap items-center gap-3">
            {localize(group.tag.title)}
            <LevelBadge level={group.level} />
          </span>
        }
      />
      <ul className="space-y-3">
        {group.words.map((word) => (
          <WordRow key={word.id} word={word} />
        ))}
      </ul>
      {/* Study and Practice modes arrive in roadmap steps 7-8. */}
      <SoonActions
        actions={[
          { label: t.vocabulary.study, variant: 'primary' },
          { label: t.vocabulary.practiceAll, variant: 'secondary' },
          { label: t.vocabulary.practiceUnlearned, variant: 'secondary' },
        ]}
        hint={t.vocabulary.modesSoon}
      />
    </>
  )
}
