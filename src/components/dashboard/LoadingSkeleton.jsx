export function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading dashboard">
      <div className="h-44 rounded-2xl bg-slate-200/80 dark:bg-navy-800/70" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="h-28 rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-navy-900"
          >
            <div className="h-3 w-24 rounded bg-slate-200 dark:bg-navy-800" />
            <div className="mt-4 h-7 w-16 rounded bg-slate-200 dark:bg-navy-800" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <div className="h-60 rounded-2xl bg-slate-200/70 dark:bg-navy-800/60" />
          <div className="h-60 rounded-2xl bg-slate-200/70 dark:bg-navy-800/60" />
        </div>
        <div className="h-96 rounded-2xl bg-slate-200/70 lg:col-span-4 dark:bg-navy-800/60" />
      </div>
    </div>
  )
}
