export function FeatureCard({ icon: Icon, title, description }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-teal-400/80 hover:shadow-lg dark:border-slate-800 dark:bg-navy-900 dark:hover:border-teal-500/60">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-teal-400 shadow-xs transition-colors group-hover:bg-teal-600 group-hover:text-white dark:bg-teal-500/15 dark:text-teal-400 dark:ring-1 dark:ring-teal-500/30 dark:group-hover:bg-teal-500 dark:group-hover:text-navy-950">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-display text-lg font-bold text-navy-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </article>
  )
}
