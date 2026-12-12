import { Bookmark, Clock, Eye } from 'lucide-react'

export function DeadlinePanel({
  schemes = [],
  savedIds = [],
  recentlyViewedIds = [],
  onViewDetails,
}) {
  const savedSchemes = savedIds
    .map((id) => schemes.find((s) => s.id === id))
    .filter(Boolean)

  const recentSchemes = recentlyViewedIds
    .map((id) => schemes.find((s) => s.id === id))
    .filter(Boolean)

  return (
    <aside className="space-y-5" aria-label="Recent activity">
      {/* Recently Saved Opportunities */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-navy-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-navy-900 dark:text-white">
            <Bookmark className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            <h3>Recently Saved</h3>
          </div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {savedSchemes.length}
          </span>
        </div>

        {savedSchemes.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            No saved schemes yet. Save a scheme to find it here.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {savedSchemes.slice(0, 4).map((scheme) => (
              <li key={scheme.id}>
                <button
                  type="button"
                  onClick={() => onViewDetails(scheme)}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5 text-left text-xs transition-colors hover:border-teal-300 dark:border-slate-800 dark:bg-navy-950/60 dark:hover:border-teal-500/50"
                >
                  <span className="truncate font-semibold text-navy-900 dark:text-slate-100">
                    {scheme.name}
                  </span>
                  <Eye className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Recently Viewed */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-navy-900">
        <div className="flex items-center gap-2 text-sm font-bold text-navy-900 dark:text-white">
          <Clock className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <h3>Recently Viewed</h3>
        </div>

        {recentSchemes.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Viewed schemes will show up here.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {recentSchemes.map((scheme) => (
              <li key={scheme.id}>
                <button
                  type="button"
                  onClick={() => onViewDetails(scheme)}
                  className="w-full truncate rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-left text-xs font-medium text-slate-700 transition-colors hover:border-teal-300 hover:text-navy-900 dark:border-slate-800 dark:bg-navy-950/60 dark:text-slate-300 dark:hover:text-white"
                >
                  {scheme.name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  )
}
