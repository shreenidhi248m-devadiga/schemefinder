import { Bookmark, CalendarClock, CheckCircle2, Clock, Eye, Lightbulb } from 'lucide-react'

const APPLICATION_REMINDERS = [
  'Verify eligibility rules directly on the official .gov.in portal before applying.',
  'Ensure Aadhaar e-KYC and bank account DBT seeding are up to date.',
  'Keep current income, residence, and academic certificates ready in PDF format.',
]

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

  const upcomingVerifiedDeadlines = savedSchemes.filter((s) => Boolean(s.verifiedDeadlineIso))

  return (
    <aside className="space-y-5" aria-label="Deadlines and recent activity">
      {/* Upcoming Verified Deadlines */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-navy-900">
        <div className="flex items-center gap-2 text-sm font-bold text-navy-900 dark:text-white">
          <CalendarClock className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <h3>Upcoming Verified Deadlines</h3>
        </div>

        {upcomingVerifiedDeadlines.length === 0 ? (
          <p className="mt-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-navy-950/60 dark:text-slate-300">
            No fixed upcoming cutoff dates among your saved schemes. Check each official portal
            for active cycle announcements.
          </p>
        ) : (
          <ul className="mt-3 space-y-2.5">
            {upcomingVerifiedDeadlines.map((scheme) => (
              <li key={scheme.id}>
                <button
                  type="button"
                  onClick={() => onViewDetails(scheme)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition-colors hover:border-teal-400 dark:border-slate-800 dark:bg-navy-950/60"
                >
                  <p className="text-xs font-bold text-navy-900 dark:text-white">{scheme.name}</p>
                  <p className="mt-1 text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                    Deadline: {scheme.lastDate}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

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
            No saved schemes yet. Bookmark any scheme card to revisit it quickly here.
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
            Open any scheme&rsquo;s details to build your recent viewing history.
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

      {/* Helpful Application Reminders */}
      <div className="rounded-2xl border border-teal-200/70 bg-teal-50/50 p-5 dark:border-teal-500/20 dark:bg-teal-500/10">
        <div className="flex items-center gap-2 text-sm font-bold text-navy-900 dark:text-white">
          <Lightbulb className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <h3>Helpful Reminders</h3>
        </div>
        <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
          {APPLICATION_REMINDERS.map((tip) => (
            <li key={tip} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400"
                aria-hidden="true"
              />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
