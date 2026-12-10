import { useEffect } from 'react'
import { Calendar, CheckCircle2, ExternalLink, Info, Users, X } from 'lucide-react'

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-navy-900"
          aria-label="Close scheme details"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 pr-8">
          <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-800">
            {scheme.category}
          </span>
          {scheme.isSample ? (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
              Sample Development Preview
            </span>
          ) : (
            scheme.lastVerifiedAt && (
              <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-800">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Verified {scheme.lastVerifiedAt}
              </span>
            )
          )}
        </div>

        <h2
          id="scheme-modal-title"
          className="mt-4 font-display text-2xl font-bold text-navy-900"
        >
          {scheme.name}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">{scheme.summary}</p>

        <div className="mt-5 space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex items-start gap-2.5 text-sm">
            <Users className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
            <div>
              <span className="font-semibold text-navy-900">Eligible Applicants: </span>
              <span className="text-slate-700">{scheme.eligibleApplicants}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-sm">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
            <div>
              <span className="font-semibold text-navy-900">Application Deadline: </span>
              <span className="text-slate-700">
                {scheme.lastDate || 'Not verified in preview — check the official portal'}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Key Eligibility Requirements
          </h3>
          <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
            {scheme.keyRequirements.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600"
                  aria-hidden="true"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-navy-100 bg-navy-50/60 p-3.5 text-xs text-slate-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-800" aria-hidden="true" />
          <p>
            SchemeFinder AI is an independent discovery tool. Always review official rules,
            required documents, and active deadlines on{' '}
            <span className="font-semibold text-navy-900">{scheme.officialPortalName}</span> before
            submitting an application.
          </p>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Close
          </button>
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
          >
            <span>Visit {scheme.officialPortalName}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
