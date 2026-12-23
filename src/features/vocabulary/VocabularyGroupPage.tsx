import { useParams } from 'react-router'
import { getVocabularyGroup } from '../../shared/content'
import { useProgressActions, useWordLearned } from '../../shared/db'
import { localize, t } from '../../shared/i18n'
import { ButtonLink, LevelBadge, MessagePage, PageHeader, StateCheckbox } from '../../shared/ui'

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
          {word.kanji || word.kana}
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
      <MessagePage back={back} icon="🧐" title={t.vocabulary.notFoundTitle}>
        {t.vocabulary.notFoundBody}
      </MessagePage>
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
      <div className="mt-6 grid gap-3">
        <ButtonLink to="study">{t.vocabulary.study}</ButtonLink>
        <ButtonLink to="write/all" variant="secondary">
          {t.vocabulary.writeAll}
        </ButtonLink>
        <ButtonLink to="write/unlearned" variant="secondary">
          {t.vocabulary.writeUnlearned}
        </ButtonLink>
        <ButtonLink to="match/all" variant="secondary">
          {t.vocabulary.matchAll}
        </ButtonLink>
        <ButtonLink to="match/unlearned" variant="secondary">
          {t.vocabulary.matchUnlearned}
        </ButtonLink>
      </div>
    </>
  )
}
