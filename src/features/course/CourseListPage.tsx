import { Link } from 'react-router'
import type { CourseEntry, CourseEntryType } from '../../../content/types'
import { getCourseEntries } from '../../shared/content'
import { useEntryCompleted, useProgressActions } from '../../shared/db'
import { localize, t } from '../../shared/i18n'
import { PageHeader, StateCheckbox } from '../../shared/ui'

const icons: Record<CourseEntryType, string> = {
  'grammar-lesson': '📖',
  'vocabulary-study': '🃏',
  'vocabulary-practice': '✏️',
}

const rowAction =
  'flex min-h-14 flex-1 items-center gap-3 rounded-xl px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600'

function EntryRow({ entry }: { entry: CourseEntry }) {
  const completed = useEntryCompleted(entry.id)
  const { setEntryCompleted } = useProgressActions()
  const title = localize(entry.title)

  const content = (
    <>
      <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream text-xl">
        {icons[entry.type]}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="font-medium">{title}</span>
        <span className="text-sm text-ink-soft">{t.course.entryTypes[entry.type]}</span>
      </span>
    </>
  )

  return (
    <li className={`flex items-center gap-1 rounded-2xl p-2 shadow-soft transition-colors ${completed ? 'bg-mint-100' : 'bg-surface'}`}>
      {entry.type === 'grammar-lesson' ? (
        <Link to={`/course/${entry.id}`} className={`${rowAction} hover:bg-coral-50/70`}>
          {content}
          <span aria-hidden="true" className="text-xl text-coral-300">
            ›
          </span>
        </Link>
      ) : (
        // Study and Practice modes arrive in roadmap steps 7-8; the button does nothing yet.
        <button type="button" className={`${rowAction} cursor-default`}>
          {content}
          <span className="rounded-full bg-coral-50 px-2 py-0.5 text-xs font-semibold text-coral-700">
            {t.course.soon}
          </span>
        </button>
      )}
      <StateCheckbox
        checked={completed}
        onChange={(checked) => setEntryCompleted(entry.id, checked)}
        label={title}
        checkedText={t.course.completed}
        uncheckedText={t.course.notCompleted}
      />
    </li>
  )
}

export function CourseListPage() {
  return (
    <>
      <PageHeader title={t.sections.course} description={t.course.intro} />
      <ol className="space-y-3">
        {getCourseEntries().map((entry) => (
          <EntryRow key={entry.id} entry={entry} />
        ))}
      </ol>
    </>
  )
}
