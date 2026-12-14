import { useEffect, useState } from 'react'
import { BellRing, CheckCircle2, GraduationCap, Loader2, X } from 'lucide-react'
import { EDUCATION_LEVELS, STATES_AND_UTS } from '../../data/options'

const CATEGORY_OPTIONS = [
  'Scholarships',
  'Education',
  'Skills & Jobs',
  'Financial Assistance',
  'Women & Child Welfare',
  'Agriculture',
  'Healthcare',
]

const INITIAL_FORM = {
  name: '',
  category: 'Scholarships',
  allIndia: true,
  selectedStates: [],
  educationLevels: ['undergraduate'],
  benefitHighlight: '',
  shortDescription: '',
  verifiedDeadlineIso: '',
  officialPortalName: '',
  officialUrl: 'https://scholarships.gov.in/',
}

export function PublishScholarshipModal({ open, onClose, onPublish }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    if (!open) return
    setForm(INITIAL_FORM)
    setErrors({})
    setSubmitError('')

    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [open, onClose])

  if (!open) return null

  const toggleEducation = (val) => {
    setForm((prev) => {
      const exists = prev.educationLevels.includes(val)
      const next = exists
        ? prev.educationLevels.filter((item) => item !== val)
        : [...prev.educationLevels, val]
      return { ...prev, educationLevels: next }
    })
    setErrors((prev) => ({ ...prev, educationLevels: undefined }))
  }

  const toggleStateSelection = (stateName) => {
    setForm((prev) => {
      const exists = prev.selectedStates.includes(stateName)
      const next = exists
        ? prev.selectedStates.filter((s) => s !== stateName)
        : [...prev.selectedStates, stateName]
      return { ...prev, allIndia: false, selectedStates: next }
    })
    setErrors((prev) => ({ ...prev, states: undefined }))
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 4) {
      next.name = 'Enter a scholarship or scheme name (at least 4 characters).'
    }
    if (!form.allIndia && form.selectedStates.length === 0) {
      next.states = 'Select All India or choose at least one state.'
    }
    if (form.educationLevels.length === 0) {
      next.educationLevels = 'Select at least one education level.'
    }
    if (form.shortDescription.trim().length < 10) {
      next.shortDescription = 'Enter a clear short description (at least 10 characters).'
    }
    if (form.officialUrl.trim() && !/^https?:\/\//i.test(form.officialUrl.trim())) {
      next.officialUrl = 'Official URL must start with http:// or https://.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setSubmitError('')
    try {
      const states = form.allIndia
        ? ['All India / Central Schemes']
        : form.selectedStates
      await onPublish({
        name: form.name.trim(),
        category: form.category,
        states,
        educationLevels: form.educationLevels,
        benefitHighlight: form.benefitHighlight.trim(),
        shortDescription: form.shortDescription.trim(),
        verifiedDeadlineIso: form.verifiedDeadlineIso || null,
        officialPortalName: form.officialPortalName.trim() || 'Official Scholarship Portal',
        officialUrl: form.officialUrl.trim() || 'https://scholarships.gov.in/',
      })
      onClose()
    } catch (err) {
      setSubmitError(err.message || 'Could not publish scholarship.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-scholarship-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-navy-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-100 bg-gradient-to-br from-navy-900 via-navy-800 to-teal-700 px-6 py-4 text-white dark:border-slate-800">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20"
              aria-hidden="true"
            >
              <GraduationCap className="h-5 w-5 text-teal-300" />
            </span>
            <div>
              <h2 id="publish-scholarship-title" className="font-display text-lg font-bold">
                Add New Scholarship
              </h2>
              <p className="text-xs text-slate-200">
                Matching users are automatically notified based on their state and education profile.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6" noValidate>
          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200"
            >
              {submitError}
            </div>
          )}

          {/* Name & Category */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="new-scholarship-name"
                className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200"
              >
                Scholarship Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="new-scholarship-name"
                type="text"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                  setErrors((prev) => ({ ...prev, name: undefined }))
                }}
                placeholder="e.g., National STEM Merit Scholarship 2026"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
              />
              {errors.name && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="new-scholarship-category"
                className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200"
              >
                Category
              </label>
              <select
                id="new-scholarship-category"
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Education Levels */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200">
              Eligible Education Levels <span className="text-rose-500">*</span>
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {EDUCATION_LEVELS.map((level) => {
                const selected = form.educationLevels.includes(level.value)
                return (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => toggleEducation(level.value)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selected
                        ? 'bg-navy-900 text-white dark:bg-teal-500 dark:text-navy-950'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-300'
                    }`}
                  >
                    {selected && <CheckCircle2 className="h-3 w-3" aria-hidden="true" />}
                    <span>{level.label}</span>
                  </button>
                )
              })}
            </div>
            {errors.educationLevels && (
              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {errors.educationLevels}
              </p>
            )}
          </div>

          {/* Eligible States */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200">
                Eligible States / Coverage <span className="text-rose-500">*</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setForm((prev) => ({
                    ...prev,
                    allIndia: !prev.allIndia,
                    selectedStates: [],
                  }))
                  setErrors((prev) => ({ ...prev, states: undefined }))
                }}
                aria-pressed={form.allIndia}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  form.allIndia
                    ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-navy-950'
                    : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-300'
                }`}
              >
                All India / Central
              </button>
            </div>

            {!form.allIndia && (
              <div className="mt-2.5 max-h-36 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-700 dark:bg-navy-950/70">
                <div className="flex flex-wrap gap-1.5">
                  {STATES_AND_UTS.filter((s) => s !== 'All India / Central Schemes').map(
                    (stateName) => {
                      const active = form.selectedStates.includes(stateName)
                      return (
                        <button
                          key={stateName}
                          type="button"
                          onClick={() => toggleStateSelection(stateName)}
                          aria-pressed={active}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            active
                              ? 'bg-navy-900 text-white dark:bg-teal-500 dark:text-navy-950'
                              : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300'
                          }`}
                        >
                          {stateName}
                        </button>
                      )
                    }
                  )}
                </div>
              </div>
            )}
            {errors.states && (
              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {errors.states}
              </p>
            )}
          </div>

          {/* Benefit & Deadline */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="new-scholarship-benefit"
                className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200"
              >
                Benefit Highlight
              </label>
              <input
                id="new-scholarship-benefit"
                type="text"
                value={form.benefitHighlight}
                onChange={(e) => setForm((prev) => ({ ...prev, benefitHighlight: e.target.value }))}
                placeholder="e.g., ₹50,000 per year tuition support"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="new-scholarship-deadline"
                className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200"
              >
                Application Deadline
              </label>
              <input
                id="new-scholarship-deadline"
                type="date"
                value={form.verifiedDeadlineIso}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, verifiedDeadlineIso: e.target.value }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="new-scholarship-description"
              className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200"
            >
              Short Description &amp; Eligibility <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="new-scholarship-description"
              rows={3}
              value={form.shortDescription}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, shortDescription: e.target.value }))
                setErrors((prev) => ({ ...prev, shortDescription: undefined }))
              }}
              placeholder="Briefly describe who can apply and what support the scholarship offers."
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
            />
            {errors.shortDescription && (
              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {errors.shortDescription}
              </p>
            )}
          </div>

          {/* Official Source */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="new-scholarship-portal"
                className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200"
              >
                Official Portal Name
              </label>
              <input
                id="new-scholarship-portal"
                type="text"
                value={form.officialPortalName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, officialPortalName: e.target.value }))
                }
                placeholder="e.g., National Scholarship Portal (NSP)"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="new-scholarship-url"
                className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200"
              >
                Official Website URL
              </label>
              <input
                id="new-scholarship-url"
                type="url"
                value={form.officialUrl}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, officialUrl: e.target.value }))
                  setErrors((prev) => ({ ...prev, officialUrl: undefined }))
                }}
                placeholder="https://scholarships.gov.in/"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
              />
              {errors.officialUrl && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.officialUrl}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <BellRing className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <span>Related users with matching profiles will be notified automatically.</span>
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-navy-800 disabled:opacity-60 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
                <span>{submitting ? 'Publishing...' : 'Publish & Notify Users'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
