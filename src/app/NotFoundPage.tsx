import { Link } from 'react-router'
import { t } from '../shared/i18n'
import { Placeholder } from '../shared/ui'

export function NotFoundPage() {
  return (
    <Placeholder icon="🧐" title={t.notFound.title}>
      <p>{t.notFound.body}</p>
      <Link to="/" className="mt-3 inline-block font-semibold text-coral-700 underline">
        {t.notFound.home}
      </Link>
    </Placeholder>
  )
}
