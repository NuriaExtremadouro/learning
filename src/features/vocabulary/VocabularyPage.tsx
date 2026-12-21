import { t } from '../../shared/i18n'
import { PageHeader, Placeholder } from '../../shared/ui'

export function VocabularyPage() {
  return (
    <>
      <PageHeader title={t.sections.vocabulary} />
      <Placeholder icon="🌱" title={t.common.comingSoon}>
        {t.vocabulary.placeholder}
      </Placeholder>
    </>
  )
}
