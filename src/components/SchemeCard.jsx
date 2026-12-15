import {
  Calendar,
  ExternalLink,
  Eye,
  IndianRupee,
} from 'lucide-react'

export function SchemeCard({
  scheme,
  onViewDetails,
  onOfficialLinkClick,
}) {
  const hasVerifiedLastDate = Boolean(scheme.lastDate)

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-teal-300/60 bg-gradient-to-br from-[#E9F2FC] via-[#F7FAFF] to-[#E2F7F2] shadow-md shadow-navy-900/5 transition-all duration-200 hover:-translate-y-1 hover:border-teal-500/80 hover:shadow-xl hover:shadow-teal-900/10 dark:border-teal-500/30 dark:from-navy-900 dark:via-[#0D2342] dark:to-[#0A2C3A] dark:shadow-black/30 dark:hover:border-teal-400">
      {/* Top Brand Color Accent Strip */}
      <div
        className="h-1.5 w-full bg-gradient-to-r from-navy-900 via-teal-600 to-teal-400"
        aria-hidden="true"
      />

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Category Tag */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-teal-300 shadow-2xs dark:bg-teal-500/20 dark:text-teal-300 dark:ring-1 dark:ring-teal-400/30">
              {scheme.category}
            </span>
            {scheme.isNew && (
              <span className="inline-flex items-center rounded-full bg-teal-500 px-2.5 py-0.5 text-xs font-bold text-navy-950 shadow-2xs">
                New
              </span>
            )}
          </div>

          {/* Scheme Name */}
          <h3 className="mt-3.5 font-display text-lg font-bold leading-snug text-navy-900 dark:text-white">
            {scheme.name}
          </h3>

          {/* Money / Benefit Amount */}
          {scheme.benefitHighlight && (
            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-emerald-200/90 bg-emerald-50/90 px-2.5 py-1 text-sm font-bold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
              <IndianRupee className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>{scheme.benefitHighlight}</span>
            </div>
          )}

          {/* Clean 2-Line Summary */}
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {scheme.eligibleApplicants}
          </p>
        </div>

        {/* Red Deadline & Actions */}
        <div className="mt-4 pt-3">
          <div className="flex items-start gap-2 rounded-xl border border-rose-200/80 bg-rose-50/90 px-3 py-2 text-sm font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <span>
              <strong className="font-bold text-rose-800 dark:text-rose-200">
                Deadline:
              </strong>{' '}
              {hasVerifiedLastDate ? scheme.lastDate : 'Check official website'}
            </span>
          </div>

          <div className="mt-3.5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetails(scheme)}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-navy-900 to-teal-700 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-navy-800 hover:to-teal-600 dark:from-teal-500 dark:to-teal-400 dark:text-navy-950 dark:hover:from-teal-400 dark:hover:to-teal-300"
            >
              <Eye className="h-4 w-4 text-teal-300 dark:text-navy-950" aria-hidden="true" />
              <span>View Details</span>
            </button>

            <a
              href={scheme.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => onOfficialLinkClick?.(e, scheme)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy-900 shadow-2xs transition-colors hover:border-teal-500 hover:bg-teal-50/60 hover:text-teal-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
            >
              <span>Official Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
