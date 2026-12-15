import {
  Calendar,
  ExternalLink,
  Eye,
} from 'lucide-react'

export function SchemeCard({
  scheme,
  onViewDetails,
  onOfficialLinkClick,
}) {
  const hasVerifiedLastDate = Boolean(scheme.lastDate)

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400/80 hover:shadow-md dark:border-slate-800 dark:bg-navy-900 dark:hover:border-teal-500/60">
      <div>
        {/* Category Tag */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-navy-800 dark:bg-navy-800 dark:text-teal-300">
            {scheme.category}
          </span>
          {scheme.isNew && (
            <span className="inline-flex items-center rounded-full bg-teal-500 px-2.5 py-0.5 text-xs font-bold text-navy-950">
              New
            </span>
          )}
        </div>

        {/* Scheme Name */}
        <h3 className="mt-3.5 font-display text-lg font-bold leading-snug text-navy-900 dark:text-white">
          {scheme.name}
        </h3>

        {/* Clean 2-Line Summary */}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {scheme.eligibleApplicants}
        </p>
      </div>

      {/* Red Deadline & Actions */}
      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex items-start gap-2 text-sm font-medium text-rose-600 dark:text-rose-400">
          <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-rose-700 dark:text-rose-300">
              Deadline:
            </strong>{' '}
            {hasVerifiedLastDate ? scheme.lastDate : 'Check official website'}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(scheme)}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
          >
            <Eye className="h-4 w-4 text-teal-400 dark:text-navy-950" aria-hidden="true" />
            <span>View Details</span>
          </button>

          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => onOfficialLinkClick?.(e, scheme)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-teal-500 hover:bg-teal-50/50 hover:text-teal-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            <span>Official Site</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
