import {
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Eye,
  Sparkles,
  Users,
} from 'lucide-react'

export function SchemeCard({ scheme, onViewDetails }) {
  const hasVerifiedLastDate = Boolean(scheme.lastDate)

  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-teal-200/70 bg-gradient-to-br from-[#EDF5FD] via-[#F8FBFF] to-[#E6FAF5] p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-teal-400/80 hover:shadow-lg dark:border-slate-800 dark:from-navy-900 dark:via-[#0D2342] dark:to-[#0B2E3C] dark:hover:border-teal-500/60">
      {/* Subtle left accent bar */}
      <div
        className="absolute inset-y-0 left-0 w-1 bg-slate-200 transition-colors group-hover:bg-teal-500 dark:bg-navy-800 dark:group-hover:bg-teal-400"
        aria-hidden="true"
      />

      <div className="pl-1">
        {/* Category & Verified Tag */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-800 ring-1 ring-navy-100 dark:bg-navy-800 dark:text-teal-300 dark:ring-navy-700">
            {scheme.category}
          </span>
          {scheme.providerType && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
              <Building2 className="h-3 w-3" aria-hidden="true" />
              {scheme.providerType}
            </span>
          )}
          {scheme.lastVerifiedAt && (
            <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Checked {scheme.lastVerifiedAt}
            </span>
          )}
        </div>

        {/* Scheme Name */}
        <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy-900 dark:text-white">
          {scheme.name}
        </h3>

        {/* Key Benefit Highlight */}
        {scheme.benefitHighlight && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-semibold text-teal-700 ring-1 ring-slate-200/80 dark:bg-navy-950 dark:text-teal-300 dark:ring-slate-700">
            <Sparkles className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            <span>{scheme.benefitHighlight}</span>
          </div>
        )}

        {/* Eligible Applicants */}
        <div className="mt-3.5 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
          <Users className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-navy-900 dark:text-slate-100">
              For:
            </strong>{' '}
            {scheme.eligibleApplicants}
          </span>
        </div>

        {scheme.keyRequirements?.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Who can apply
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {scheme.keyRequirements.map((req, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400"
                    aria-hidden="true"
                  />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Deadline & Actions */}
      <div className="mt-6 border-t border-slate-100 pt-4 pl-1 dark:border-slate-800">
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <Calendar className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <span>
            <strong className="font-medium text-navy-900 dark:text-slate-100">
              Deadline:
            </strong>{' '}
            {hasVerifiedLastDate ? scheme.lastDate : 'Check official website'}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(scheme)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
          >
            <Eye className="h-3.5 w-3.5 text-teal-400 dark:text-navy-950" aria-hidden="true" />
            <span>View Details</span>
          </button>

          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 transition-colors hover:border-teal-600 hover:bg-teal-50/40 hover:text-teal-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            <span>Official Website</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
