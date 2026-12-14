import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import {
  Bookmark,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileText,
  Info,
  Scale,
  X,
} from 'lucide-react'
import { SchemeRating } from './SchemeRating'

export function SchemeDetailModal({
  scheme,
  onClose,
  isSaved = false,
  onToggleSave,
  ratingInfo,
  onRateScheme,
}) {
  useEffect(() => {
    if (!scheme) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [scheme, onClose])

  if (!scheme) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-700 dark:bg-navy-900"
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

        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2 pr-10">
          <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-800 dark:bg-navy-800 dark:text-teal-300">
            {scheme.category}
          </span>
          {scheme.lastVerifiedAt && (
            <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Checked {scheme.lastVerifiedAt}
            </span>
          )}
          {scheme.benefitHighlight && (
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 dark:border-slate-700 dark:bg-navy-950 dark:text-teal-300">
              {scheme.benefitHighlight}
            </span>
          )}
        </div>

        {/* Title & Full Description */}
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

        {/* Quick Facts */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-700 dark:bg-navy-950/70">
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
                <strong className="font-semibold text-navy-900 dark:text-slate-100">Deadline:</strong>{' '}
                {scheme.lastDate || 'Check the official website for dates.'}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-navy-900 dark:text-slate-100">Official website:</strong>{' '}
                {scheme.officialPortalName}
                {scheme.lastVerifiedAt ? ` (Last verified ${scheme.lastVerifiedAt})` : ''}
              </span>
            </li>
          </ul>
        </div>

        {/* Eligibility Requirements */}
        <div className="mt-5 rounded-xl border border-navy-800 bg-navy-900 p-4 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-navy-800">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-teal-200">
            Who can apply
          </h3>
          {scheme.keyRequirements?.length > 0 ? (
            <ul className="mt-2.5 space-y-2 text-sm text-slate-100">
              {scheme.keyRequirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden="true" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2.5 text-sm text-slate-100">
              Check {scheme.officialPortalName} for the full eligibility rules.
            </p>
          )}
        </div>

        {/* Required Documents */}
        {Array.isArray(scheme.requiredDocuments) && scheme.requiredDocuments.length > 0 && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-navy-950/60">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-teal-300">
              <FileText className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <span>Documents needed</span>
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {scheme.requiredDocuments.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" aria-hidden="true" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Benefits & Limitations */}
        {Array.isArray(scheme.benefitsAndLimitations) && scheme.benefitsAndLimitations.length > 0 && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-navy-950/60">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-teal-300">
              <Scale className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <span>Benefits and limits</span>
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {scheme.benefitsAndLimitations.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-700 dark:bg-teal-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Application Steps */}
        {Array.isArray(scheme.applicationSteps) && scheme.applicationSteps.length > 0 && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-700 dark:bg-navy-950/60">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-teal-300">
              <ClipboardList className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <span>How to Apply</span>
            </h3>
            <ol className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {scheme.applicationSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[11px] font-bold text-teal-400 dark:bg-teal-500/20 dark:text-teal-300">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Transparency Note */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-teal-200 border-l-4 border-l-teal-600 bg-teal-50 p-4 text-xs text-slate-700 dark:border-teal-500/30 dark:border-l-teal-400 dark:bg-teal-500/10 dark:text-slate-300">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-navy-900 dark:text-white">
              Before you apply
            </p>
            <p className="mt-1 leading-relaxed">
              SchemeFinder AI is an independent guide. Approval is not guaranteed. Check the latest
              rules, documents, and dates on{' '}
              <span className="font-semibold text-navy-900 dark:text-white">
                {scheme.officialPortalName}
              </span>{' '}
              before applying.
            </p>
          </div>
        </div>

        {/* Rating */}
        {onRateScheme && (
          <div className="mt-5">
            <SchemeRating
              schemeId={scheme.id}
              schemeName={scheme.name}
              ratingInfo={ratingInfo}
              onRate={onRateScheme}
            />
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {onToggleSave && (
              <button
                type="button"
                onClick={() => onToggleSave(scheme.id)}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors sm:w-auto ${
                  isSaved
                    ? 'border-teal-500 bg-teal-50 text-teal-800 dark:border-teal-400/50 dark:bg-teal-500/15 dark:text-teal-300'
                    : 'border-slate-300 bg-white text-navy-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100 dark:hover:bg-navy-800'
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span>{isSaved ? 'Saved Scheme' : 'Save Scheme'}</span>
              </button>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row">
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
              <span>Open official website</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
