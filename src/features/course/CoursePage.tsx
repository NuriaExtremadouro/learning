import { t } from '../../shared/i18n'
import { PageHeader, Placeholder } from '../../shared/ui'

export function CoursePage() {
  return (
    <>
      <PageHeader title={t.sections.course} />
      <Placeholder icon="🌱" title={t.common.comingSoon}>
        {t.course.placeholder}
      </Placeholder>
    </>
  )
}
