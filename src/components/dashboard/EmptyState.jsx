export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-12 text-center dark:border-slate-700 dark:bg-navy-950/50">
      {Icon && (
        <span
          className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-teal-600 shadow-xs ring-1 ring-slate-200 dark:bg-navy-900 dark:text-teal-400 dark:ring-slate-700"
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>
      )}
      <h3 className="mt-4 font-display text-base font-bold text-navy-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-300">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center justify-center rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
