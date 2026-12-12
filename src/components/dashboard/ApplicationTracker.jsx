import { useState } from 'react'
import { ClipboardCheck, ExternalLink, Info, Plus, Trash2 } from 'lucide-react'
import { TRACKER_STATUSES } from '../../services/dashboardService'
import { EmptyState } from './EmptyState'

const STATUS_BADGE_STYLES = {
  Interested: 'bg-slate-100 text-slate-700 dark:bg-navy-800 dark:text-slate-200',
  'Preparing Documents': 'bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  Applied: 'bg-sky-50 text-sky-800 border border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  'Under Review': 'bg-indigo-50 text-indigo-800 border border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
  Approved: 'bg-teal-50 text-teal-800 border border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30',
  Rejected: 'bg-rose-50 text-rose-800 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
}

export function ApplicationTracker({
  schemes = [],
  trackedApps = [],
  onUpsertApp,
  onDeleteApp,
  onExploreSchemes,
  onViewDetails,
}) {
  const [selectedSchemeId, setSelectedSchemeId] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('Interested')
  const [notes, setNotes] = useState('')
  const [formError, setFormError] = useState('')

  const untrackedSchemes = schemes.filter(
    (s) => !trackedApps.some((app) => app.schemeId === s.id)
  )

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!selectedSchemeId) {
      setFormError('Please select a scheme to add to your tracker.')
      return
    }
    setFormError('')
    const scheme = schemes.find((s) => s.id === selectedSchemeId)
    await onUpsertApp({
      schemeId: selectedSchemeId,
      schemeName: scheme?.name || selectedSchemeId,
      status: selectedStatus,
      notes: notes.trim(),
    })
    setSelectedSchemeId('')
    setSelectedStatus('Interested')
    setNotes('')
  }

  return (
    <section
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-navy-900"
      aria-labelledby="application-tracker-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex items-start gap-3">
          <span
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-400 dark:bg-teal-500/15 dark:text-teal-300"
            aria-hidden="true"
          >
            <ClipboardCheck className="h-5 w-5" />
          </span>
          <div>
            <h2
              id="application-tracker-heading"
              className="font-display text-lg font-bold text-navy-900 dark:text-white"
            >
              Application Tracker
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Record and organize your personal application stages across official portals.
            </p>
          </div>
        </div>
      </div>

      {/* Honest Self-Managed Notice */}
      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-navy-950/60 dark:text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" />
        <p>
          Application statuses below are self-recorded by you for tracking purposes. Always verify
          your official submission status directly on the administering government portal.
        </p>
      </div>

      {/* Add Application Form */}
      {untrackedSchemes.length > 0 && (
        <form onSubmit={handleAdd} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label htmlFor="tracker-scheme" className="sr-only">
              Select scheme to track
            </label>
            <select
              id="tracker-scheme"
              value={selectedSchemeId}
              onChange={(e) => {
                setSelectedSchemeId(e.target.value)
                setFormError('')
              }}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-xs font-medium text-navy-900 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
            >
              <option value="">Choose a scheme to track...</option>
              {untrackedSchemes.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="tracker-status" className="sr-only">
              Initial status
            </label>
            <select
              id="tracker-status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-xs font-medium text-navy-900 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
            >
              {TRACKER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="tracker-note" className="sr-only">
              Personal note
            </label>
            <input
              id="tracker-note"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Note (optional)"
              className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-xs text-navy-900 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add</span>
            </button>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-rose-600 sm:col-span-12 dark:text-rose-400">
              {formError}
            </p>
          )}
        </form>
      )}

      {/* Tracked Applications List or Empty State */}
      <div className="mt-6">
        {trackedApps.length === 0 ? (
          <EmptyState
            icon={ClipboardCheck}
            title="No tracked applications yet"
            description="Add a scheme above or click Track on any recommended scheme to monitor your personal preparation and submission progress."
            actionLabel="Explore Schemes"
            onAction={onExploreSchemes}
          />
        ) : (
          <div className="space-y-3">
            {trackedApps.map((app) => {
              const scheme = schemes.find((s) => s.id === app.schemeId)
              return (
                <div
                  key={app.schemeId}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-navy-950/60"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          STATUS_BADGE_STYLES[app.status] || STATUS_BADGE_STYLES.Interested
                        }`}
                      >
                        {app.status}
                      </span>
                      {app.updatedAt && (
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          Updated {app.updatedAt}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1.5 truncate font-display text-sm font-bold text-navy-900 dark:text-white">
                      {scheme?.name || app.schemeName}
                    </h3>
                    {app.notes && (
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                        {app.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label htmlFor={`status-${app.schemeId}`} className="sr-only">
                      Update status for {scheme?.name || app.schemeName}
                    </label>
                    <select
                      id={`status-${app.schemeId}`}
                      value={app.status}
                      onChange={(e) =>
                        onUpsertApp({
                          ...app,
                          status: e.target.value,
                        })
                      }
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-navy-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100"
                    >
                      {TRACKER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    {scheme && onViewDetails && (
                      <button
                        type="button"
                        onClick={() => onViewDetails(scheme)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:hover:bg-navy-800"
                      >
                        Details
                      </button>
                    )}

                    {scheme?.officialUrl && (
                      <a
                        href={scheme.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-teal-700 hover:border-teal-500 dark:border-slate-700 dark:bg-navy-900 dark:text-teal-300"
                        aria-label={`Open official portal for ${scheme.name}`}
                      >
                        <span>Portal</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onDeleteApp(app.schemeId)}
                      className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                      aria-label={`Remove ${scheme?.name || app.schemeName} from tracker`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
