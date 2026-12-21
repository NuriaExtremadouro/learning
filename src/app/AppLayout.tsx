import { Link, NavLink, Outlet } from 'react-router'
import { t } from '../shared/i18n'

const sections = [
  { to: '/course', label: t.sections.course, icon: '🧭' },
  { to: '/vocabulary', label: t.sections.vocabulary, icon: '🗂️' },
  { to: '/grammar', label: t.sections.grammar, icon: '📖' },
]

export function AppLayout() {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-line bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <span lang="ja" aria-hidden="true" className="text-coral-600">
              日本語
            </span>
            <span>{t.appName}</span>
          </Link>
          <div className="flex items-center gap-1">
            {/* Desktop: sections in the top bar */}
            <nav aria-label={t.common.sectionsNav} className="hidden gap-1 md:flex">
              {sections.map((section) => (
                <NavLink
                  key={section.to}
                  to={section.to}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center gap-2 rounded-xl px-3 font-medium transition-colors ${
                      isActive ? 'bg-coral-100 text-coral-700' : 'text-ink-soft hover:bg-coral-50'
                    }`
                  }
                >
                  <span aria-hidden="true">{section.icon}</span>
                  {section.label}
                </NavLink>
              ))}
            </nav>
            <NavLink
              to="/data"
              aria-label={t.data.title}
              title={t.data.title}
              className={({ isActive }) =>
                `flex size-11 items-center justify-center rounded-xl text-xl transition-colors ${
                  isActive ? 'bg-coral-100' : 'hover:bg-coral-50'
                }`
              }
            >
              <span aria-hidden="true">💾</span>
            </NavLink>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pt-6 pb-28 md:pb-12">
        <Outlet />
      </main>

      {/* Mobile: tab bar at the bottom, within thumb reach */}
      <nav
        aria-label={t.common.sectionsNav}
        className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-3">
          {sections.map((section) => (
            <NavLink
              key={section.to}
              to={section.to}
              className={({ isActive }) =>
                `flex min-h-16 flex-col items-center justify-center gap-0.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-coral-700' : 'text-ink-soft'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-14 items-center justify-center rounded-full text-lg ${isActive ? 'bg-coral-100' : ''}`}
                  >
                    {section.icon}
                  </span>
                  {section.label}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
