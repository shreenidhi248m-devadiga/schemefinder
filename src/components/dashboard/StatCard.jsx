export function StatCard({ label, value, hint, icon: Icon, accent = 'teal' }) {
  const accentStyles =
    accent === 'navy'
      ? 'bg-navy-900 text-teal-400 dark:bg-navy-800 dark:text-teal-300'
      : 'bg-teal-50 text-teal-700 ring-1 ring-teal-200/80 dark:bg-teal-500/15 dark:text-teal-300 dark:ring-teal-500/30'

  return (
    <article className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md dark:border-slate-800 dark:bg-navy-900 dark:hover:border-teal-500/50">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold text-navy-900 dark:text-white">
            {value}
          </p>
        </div>
        <span
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accentStyles}`}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
      {hint && (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{hint}</p>
      )}
    </article>
  )
}
