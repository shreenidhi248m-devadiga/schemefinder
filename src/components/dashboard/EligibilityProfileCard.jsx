import { useEffect, useState } from 'react'
import { CheckCircle2, Info, Loader2, Sparkles, UserCheck } from 'lucide-react'
import {
  COURSE_SUGGESTIONS,
  DISTRICT_SUGGESTIONS,
  EDUCATION_LEVELS,
  STATES_AND_UTS,
} from '../../data/options'
import { SAMPLE_AUTOFILL_PROFILE } from '../../services/dashboardService'

const INCOME_RANGES = [
  { value: 'below-1-lakh', label: 'Below ₹1,00,000 / year' },
  { value: '1-2.5-lakh', label: '₹1,00,000 – ₹2,50,000 / year' },
  { value: '2.5-4.5-lakh', label: '₹2,50,001 – ₹4,50,000 / year' },
  { value: '4.5-8-lakh', label: '₹4,50,001 – ₹8,00,000 / year' },
  { value: 'above-8-lakh', label: 'Above ₹8,00,000 / year' },
]

export function computeProfileCompletion(profile) {
  const fields = [
    profile?.state,
    profile?.district,
    profile?.educationLevel,
    profile?.courseOrQualification,
    profile?.incomeRange,
  ]
  const filled = fields.filter((val) => Boolean(val && String(val).trim())).length
  return Math.round((filled / fields.length) * 100)
}

export function EligibilityProfileCard({
  profile,
  onSaveProfile,
  compact = false,
  onOpenFullProfile,
}) {
  const [formValues, setFormValues] = useState(profile)
  const [editing, setEditing] = useState(!compact)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [saveNotice, setSaveNotice] = useState(null)

  useEffect(() => {
    setFormValues(profile)
  }, [profile])

  const completion = computeProfileCompletion(formValues)

  const handleChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }))
    setSaveNotice(null)
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const handleAutofill = () => {
    setFormValues(SAMPLE_AUTOFILL_PROFILE)
    setErrors({})
    setSaveNotice({
      type: 'info',
      text: 'Sample details added. Save your profile to continue.',
    })
  }

  const validate = () => {
    const next = {}
    if (!formValues.state) next.state = 'Choose a state to find local schemes.'
    if (!formValues.educationLevel) next.educationLevel = 'Choose your education level to find scholarships.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSaving(true)
    setSaveNotice(null)
    try {
      const res = await onSaveProfile(formValues)
      setSaveNotice({
        type: 'success',
        text: res.persistedToBackend
          ? 'Profile saved.'
          : 'Profile updated for this preview only. It will not be saved after you leave.',
      })
      if (compact) setEditing(false)
    } catch (err) {
      setSaveNotice({
        type: 'error',
        text: err.message || 'Could not save eligibility profile.',
      })
    } finally {
      setSaving(false)
    }
  }

  const inputClass =
    'mt-1.5 block w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950/80 dark:text-slate-100 dark:focus:border-teal-400 dark:focus:bg-navy-950'

  return (
    <section
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-navy-900"
      aria-labelledby="eligibility-profile-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-400 dark:bg-teal-500/15 dark:text-teal-300"
            aria-hidden="true"
          >
            <UserCheck className="h-5 w-5" />
          </span>
          <div>
            <h2
              id="eligibility-profile-heading"
              className="font-display text-lg font-bold text-navy-900 dark:text-white"
            >
              My Profile
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              We use these details to find schemes. You do not need to share ID numbers.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleAutofill}
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300 dark:hover:bg-teal-500/20"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fill Sample</span>
          </button>
          {compact && (
            <button
              type="button"
              onClick={() => (onOpenFullProfile ? onOpenFullProfile() : setEditing((p) => !p))}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-navy-800"
            >
              {editing ? 'Collapse' : 'Edit Profile'}
            </button>
          )}
        </div>
      </div>

      {/* Completion Bar */}
      <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-navy-950/60">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-navy-900 dark:text-slate-200">Profile progress</span>
          <span className="text-teal-700 dark:text-teal-400">{completion}% complete</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-navy-800">
          <div
            className="h-full rounded-full bg-teal-600 transition-all duration-300 dark:bg-teal-400"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>

      {/* Compact Readout or Full Editable Form */}
      {!editing && compact ? (
        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-navy-950 dark:text-slate-300">
              State: <strong>{formValues.state || 'Not set'}</strong>
            </span>
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-navy-950 dark:text-slate-300">
              Education:{' '}
              <strong>
                {EDUCATION_LEVELS.find((l) => l.value === formValues.educationLevel)?.label ||
                  'Not set'}
              </strong>
            </span>
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-navy-950 dark:text-slate-300">
              Income:{' '}
              <strong>
                {INCOME_RANGES.find((i) => i.value === formValues.incomeRange)?.label || 'Not set'}
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="shrink-0 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
          >
            Complete My Profile
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="profile-state"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
              >
                State *
              </label>
              <select
                id="profile-state"
                value={formValues.state}
                onChange={(e) => handleChange('state', e.target.value)}
                className={inputClass}
              >
                <option value="">Choose your state</option>
                {STATES_AND_UTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Helps us find schemes in your state.
              </p>
              {errors.state && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.state}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="profile-district"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
              >
                District
              </label>
              <input
                id="profile-district"
                type="text"
                list="profile-district-suggestions"
                value={formValues.district}
                onChange={(e) => handleChange('district', e.target.value)}
                placeholder="e.g. Pune"
                className={inputClass}
              />
              <datalist id="profile-district-suggestions">
                {DISTRICT_SUGGESTIONS.map((district) => (
                  <option key={district} value={district} />
                ))}
              </datalist>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Optional. Helps us find local schemes.
              </p>
            </div>

            <div>
              <label
                htmlFor="profile-education"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
              >
                Education Level *
              </label>
              <select
                id="profile-education"
                value={formValues.educationLevel}
                onChange={(e) => handleChange('educationLevel', e.target.value)}
                className={inputClass}
              >
                <option value="">Select education level</option>
                {EDUCATION_LEVELS.map((lvl) => (
                  <option key={lvl.value} value={lvl.value}>
                    {lvl.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Helps us find schemes for your education level.
              </p>
              {errors.educationLevel && (
                <p role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.educationLevel}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="profile-course"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
              >
                Course or study
              </label>
              <input
                id="profile-course"
                type="text"
                list="profile-course-suggestions"
                value={formValues.courseOrQualification}
                onChange={(e) => handleChange('courseOrQualification', e.target.value)}
                placeholder="e.g. B.Sc, ITI, MBA"
                className={inputClass}
              />
              <datalist id="profile-course-suggestions">
                {COURSE_SUGGESTIONS.map((course) => (
                  <option key={course} value={course} />
                ))}
              </datalist>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Helps us find schemes for your course.
              </p>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="profile-income"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
              >
                Family income per year
              </label>
              <select
                id="profile-income"
                value={formValues.incomeRange}
                onChange={(e) => handleChange('incomeRange', e.target.value)}
                className={inputClass}
              >
                <option value="">Select income range</option>
                {INCOME_RANGES.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Some schemes have an income limit.
              </p>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="profile-notes"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
              >
                Other details (optional)
              </label>
              <textarea
                id="profile-notes"
                rows={2}
                value={formValues.additionalNotes}
                onChange={(e) => handleChange('additionalNotes', e.target.value)}
                placeholder="e.g. Farming household, micro-enterprise loan, or senior citizen cover"
                className={inputClass}
              />
            </div>
          </div>

          {saveNotice && (
            <div
              role="status"
              className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                saveNotice.type === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200'
                  : saveNotice.type === 'success'
                    ? 'border-teal-200 bg-teal-50 text-teal-900 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-200'
                    : 'border-navy-100 bg-navy-50 text-slate-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-300'
              }`}
            >
              {saveNotice.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
              ) : (
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
              )}
              <span>{saveNotice.text}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-navy-800 disabled:opacity-70 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>Complete My Profile</span>
            </button>
          </div>
        </form>
      )}
    </section>
  )
}
