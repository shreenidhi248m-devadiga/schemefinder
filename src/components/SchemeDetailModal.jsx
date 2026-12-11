import { useEffect } from 'react'
import { CheckCircle2, ExternalLink, Info, X } from 'lucide-react'

export function SchemeDetailModal({ scheme, onClose }) {
  useEffect(() => {
    if (!scheme) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [scheme, onClose])

  if (!scheme) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-navy-100 bg-navy-100 p-6 shadow-2xl sm:p-8 dark:border-slate-700 dark:bg-navy-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-navy-900 dark:text-slate-400 dark:hover:bg-navy-800 dark:hover:text-white"
          aria-label="Close scheme details"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 pr-8">
          <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-800 dark:bg-navy-800 dark:text-teal-300">
            {scheme.category}
          </span>
          {scheme.lastVerifiedAt && (
            <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Verified {scheme.lastVerifiedAt}
            </span>
          )}
        </div>

        <h2
          id="scheme-modal-title"
          className="mt-4 font-display text-2xl font-bold text-navy-900 dark:text-white"
        >
          {scheme.name}
        </h2>

        {(scheme.shortDescription || scheme.summary) && (
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {scheme.shortDescription || scheme.summary}
          </p>
        )}

        <div className="mt-5 rounded-xl border border-navy-100 bg-navy-100 p-4 dark:border-slate-700 dark:bg-navy-950/70">
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-navy-900 dark:text-slate-100">Who can apply:</strong>{' '}
                {scheme.eligibleApplicants}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-navy-900 dark:text-slate-100">When to apply:</strong>{' '}
                {scheme.lastDate || 'Check the official website for current dates.'}
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-5 rounded-xl border border-navy-800 bg-navy-900 p-4 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-navy-800">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-teal-200">
            Eligibility Requirements
          </h3>
          <ul className="mt-2.5 space-y-2 text-sm text-slate-100">
            {scheme.keyRequirements.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400"
                  aria-hidden="true"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-teal-200 border-l-4 border-l-teal-600 bg-teal-50 p-4 text-xs text-slate-700 dark:border-teal-500/30 dark:border-l-teal-400 dark:bg-teal-500/10 dark:text-slate-300">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-navy-900 dark:text-white">
              Important before you apply
            </p>
            <p className="mt-1 leading-relaxed">
              SchemeFinder AI is an independent guide. Confirm the latest rules, documents, and
              deadlines on{' '}
              <span className="font-semibold text-navy-900 dark:text-white">
                {scheme.officialPortalName}
              </span>{' '}
              before applying.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-navy-800"
          >
            Close
          </button>
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
          >
            <span>Visit {scheme.officialPortalName}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
