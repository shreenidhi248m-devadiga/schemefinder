import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  Eye,
  Sparkles,
  Users,
} from 'lucide-react'

export function SchemeCard({
  scheme,
  onViewDetails,
  onOfficialLinkClick,
}) {
  const hasVerifiedLastDate = Boolean(scheme.lastDate)

  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-teal-200/70 bg-gradient-to-br from-[#EDF5FD] via-[#F8FBFF] to-[#E6FAF5] p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400/80 hover:shadow-md sm:p-5 dark:border-slate-800 dark:from-navy-900 dark:via-[#0D2342] dark:to-[#0B2E3C] dark:hover:border-teal-500/60">
      {/* Subtle left accent bar */}
      <div
        className="absolute inset-y-0 left-0 w-1 bg-slate-200 transition-colors group-hover:bg-teal-500 dark:bg-navy-800 dark:group-hover:bg-teal-400"
        aria-hidden="true"
      />

      <div className="pl-1">
        {/* Category & Verified Tag */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-full bg-navy-50 px-2.5 py-0.5 text-[11px] font-semibold text-navy-800 ring-1 ring-navy-100 dark:bg-navy-800 dark:text-teal-300 dark:ring-navy-700">
              {scheme.category}
            </span>
            {scheme.isNew && (
              <span className="inline-flex items-center rounded-full bg-teal-500 px-2 py-0.5 text-[10px] font-bold text-navy-950">
                New
              </span>
            )}
          </div>
          {scheme.lastVerifiedAt && (
            <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Checked {scheme.lastVerifiedAt}
            </span>
          )}
        </div>

        {/* Scheme Name */}
        <h3 className="mt-3 font-display text-base font-bold leading-snug text-navy-900 dark:text-white">
          {scheme.name}
        </h3>

        {/* Key Benefit Highlight */}
        {scheme.benefitHighlight && (
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700 ring-1 ring-slate-200/80 dark:bg-navy-950 dark:text-teal-300 dark:ring-slate-700">
            <Sparkles className="h-3 w-3 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            <span>{scheme.benefitHighlight}</span>
          </div>
        )}

        {/* Eligible Applicants (compact preview) */}
        <div className="mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <span className="line-clamp-2">
            <strong className="font-semibold text-navy-900 dark:text-slate-100">
              For:
            </strong>{' '}
            {scheme.eligibleApplicants}
          </span>
        </div>
      </div>

      {/* Deadline & Actions */}
      <div className="mt-4 border-t border-slate-200/70 pt-3.5 pl-1 dark:border-slate-800">
        <div className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          <span className="truncate">
            <strong className="font-medium text-navy-900 dark:text-slate-100">
              Deadline:
            </strong>{' '}
            {hasVerifiedLastDate ? scheme.lastDate : 'Check official website'}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(scheme)}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-3 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
          >
            <Eye className="h-3.5 w-3.5 text-teal-400 dark:text-navy-950" aria-hidden="true" />
            <span>View Details</span>
          </button>

          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => onOfficialLinkClick?.(e, scheme)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-teal-600 hover:bg-teal-50/40 hover:text-teal-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            <span>Official Site</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
