import {
  Bookmark,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardPlus,
  ExternalLink,
  Eye,
  Sparkles,
} from 'lucide-react'

export function RecommendedSchemeCard({
  scheme,
  isSaved,
  isTracked,
  onViewDetails,
  onToggleSave,
  onTrackScheme,
}) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400/80 hover:shadow-md sm:p-6 dark:border-slate-800 dark:bg-navy-900 dark:hover:border-teal-500/60">
      <div>
        {/* Top Row: Category + Verified + Bookmark */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-800 ring-1 ring-navy-100 dark:bg-navy-800 dark:text-teal-300 dark:ring-navy-700">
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

          <button
            type="button"
            onClick={() => onToggleSave(scheme.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Remove ${scheme.name} from saved schemes` : `Save ${scheme.name}`}
            title={isSaved ? 'Remove bookmark' : 'Save scheme'}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
              isSaved
                ? 'border-teal-400 bg-teal-50 text-teal-700 dark:border-teal-500/50 dark:bg-teal-500/15 dark:text-teal-300'
                : 'border-slate-200 bg-white text-slate-500 hover:border-teal-400 hover:text-teal-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-400 dark:hover:border-teal-400 dark:hover:text-teal-300'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>

        {/* Name & Short Description */}
        <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy-900 dark:text-white">
          {scheme.name}
        </h3>
        {scheme.shortDescription && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {scheme.shortDescription}
          </p>
        )}

        {/* Benefit Highlight (Verified) */}
        {scheme.benefitHighlight && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-semibold text-teal-700 ring-1 ring-slate-200/80 dark:bg-navy-950 dark:text-teal-300 dark:ring-slate-700">
            <Sparkles className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            <span>{scheme.benefitHighlight}</span>
          </div>
        )}

        {/* Eligibility Summary */}
        <div className="mt-3.5 rounded-xl bg-slate-50/80 p-3 text-xs leading-relaxed text-slate-600 dark:bg-navy-950/60 dark:text-slate-300">
          <strong className="font-semibold text-navy-900 dark:text-slate-100">
            Who can apply:
          </strong>{' '}
          {scheme.eligibilitySummary || scheme.eligibleApplicants}
        </div>
      </div>

      {/* Metadata & Actions */}
      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>{scheme.lastDate || 'Check official website'}</span>
          </span>
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={scheme.officialPortalName}
            className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-teal-200/80 bg-teal-50/80 px-2.5 py-1.5 font-semibold text-teal-800 shadow-xs transition-colors hover:border-teal-400 hover:bg-teal-100 dark:border-teal-500/25 dark:bg-teal-500/10 dark:text-teal-300 dark:hover:border-teal-400/50 dark:hover:bg-teal-500/15"
          >
            <span className="break-words text-left">{scheme.officialPortalName}</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(scheme)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
          >
            <Eye className="h-3.5 w-3.5 text-teal-400 dark:text-navy-950" aria-hidden="true" />
            <span>View Details</span>
          </button>

          {onTrackScheme && (
            <button
              type="button"
              onClick={() => onTrackScheme(scheme)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                isTracked
                  ? 'border-teal-300 bg-teal-50 text-teal-800 dark:border-teal-500/40 dark:bg-teal-500/15 dark:text-teal-300'
                  : 'border-slate-300 bg-white text-navy-900 hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100 dark:hover:border-teal-400'
              }`}
            >
              <ClipboardPlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isTracked ? 'Tracked' : 'Track'}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
