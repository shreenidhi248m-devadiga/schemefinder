import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  BookOpen,
  ChevronDown,
  Info,
  Layers,
  Loader2,
  MapPin,
  Search,
  SlidersHorizontal,
} from 'lucide-react'
import { EDUCATION_LEVELS, SCHEME_CATEGORIES, STATES_AND_UTS } from '../data/options'
import { searchEligibleSchemes } from '../services/schemeService'
import { SchemeCard } from './SchemeCard'

export function EligibilitySearch({ onSelectScheme }) {
  const [formState, setFormState] = useState({
    state: '',
    educationLevel: '',
    category: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [searchStatus, setSearchStatus] = useState(null)
  const abortRef = useRef(null)

  const handleChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!formState.state) {
      nextErrors.state = 'Please select your state or union territory.'
    }
    if (!formState.educationLevel) {
      nextErrors.educationLevel = 'Please choose your current education level.'
    }
    if (!formState.category) {
      nextErrors.category = 'Please choose a scheme category to explore.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    if (abortRef.current) {
      abortRef.current.abort()
    }
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    setSearchStatus(null)

    try {
      const response = await searchEligibleSchemes(formState, controller.signal)
      if (!response.connected) {
        setSearchStatus({
          type: 'disconnected',
          message: response.message,
          results: [],
        })
      } else {
        setSearchStatus({
          type: 'results',
          message: response.message,
          results: response.results,
        })
      }
    } catch (err) {
      if (err.name === 'AbortError') return
      setSearchStatus({
        type: 'error',
        message:
          err.message ||
          'We could not complete your eligibility search right now. Please try again.',
        results: [],
      })
    } finally {
      setLoading(false)
    }
  }

  const selectBase =
    'w-full appearance-none rounded-xl border bg-slate-50/80 py-3 pr-10 pl-3.5 text-sm font-medium text-navy-900 transition-all hover:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 dark:bg-navy-950/80 dark:text-slate-100 dark:hover:border-slate-600 dark:focus:bg-navy-950'

  return (
    <section
      id="eligibility-search"
      className="relative z-10 mx-auto -mt-14 max-w-7xl px-4 sm:px-6 lg:px-8"
      aria-labelledby="eligibility-search-heading"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-navy-900/8 ring-1 ring-slate-900/5 dark:border-slate-800 dark:bg-navy-900 dark:shadow-black/40 dark:ring-white/5">
        {/* Top Navy-Teal Architectural Accent Strip */}
        <div
          className="h-1.5 w-full bg-gradient-to-r from-navy-900 via-teal-500 to-navy-900 dark:from-teal-500 dark:via-teal-300 dark:to-navy-700"
          aria-hidden="true"
        />

        <div className="p-6 sm:p-8 lg:p-9">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center dark:border-slate-800">
            <div className="flex items-start gap-3.5">
              <span
                className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-400 shadow-xs sm:inline-flex dark:bg-teal-500/15 dark:text-teal-400 dark:ring-1 dark:ring-teal-500/30"
                aria-hidden="true"
              >
                <SlidersHorizontal className="h-5 w-5" />
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                  Quick Eligibility Check
                </span>
                <h2
                  id="eligibility-search-heading"
                  className="mt-0.5 font-display text-xl font-bold text-navy-900 sm:text-2xl dark:text-white"
                >
                  Search Schemes Tailored to Your Profile
                </h2>
              </div>
            </div>
            <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-300">
              All 3 fields required
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-start">
              {/* State Selection */}
              <div className="md:col-span-3">
                <label
                  htmlFor="eligibility-state"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                >
                  <MapPin className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  <span>State / UT</span>
                  <span className="text-rose-600 dark:text-rose-400" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="relative mt-2">
                  <select
                    id="eligibility-state"
                    name="state"
                    value={formState.state}
                    onChange={(e) => handleChange('state', e.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.state)}
                    aria-describedby={errors.state ? 'state-error' : undefined}
                    className={`${selectBase} ${
                      errors.state
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-500 dark:focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400'
                    }`}
                  >
                    <option value="">Select state or region</option>
                    {STATES_AND_UTS.map((stateName) => (
                      <option key={stateName} value={stateName}>
                        {stateName}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                </div>
                {errors.state && (
                  <p
                    id="state-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.state}
                  </p>
                )}
              </div>

              {/* Education Level */}
              <div className="md:col-span-3">
                <label
                  htmlFor="eligibility-education"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                >
                  <BookOpen className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  <span>Education Level</span>
                  <span className="text-rose-600 dark:text-rose-400" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="relative mt-2">
                  <select
                    id="eligibility-education"
                    name="educationLevel"
                    value={formState.educationLevel}
                    onChange={(e) => handleChange('educationLevel', e.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.educationLevel)}
                    aria-describedby={errors.educationLevel ? 'education-error' : undefined}
                    className={`${selectBase} ${
                      errors.educationLevel
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-500 dark:focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400'
                    }`}
                  >
                    <option value="">Select education level</option>
                    {EDUCATION_LEVELS.map((level) => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                </div>
                {errors.educationLevel && (
                  <p
                    id="education-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.educationLevel}
                  </p>
                )}
              </div>

              {/* Scheme Category */}
              <div className="md:col-span-3">
                <label
                  htmlFor="eligibility-category"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                >
                  <Layers className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  <span>Scheme Category</span>
                  <span className="text-rose-600 dark:text-rose-400" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="relative mt-2">
                  <select
                    id="eligibility-category"
                    name="category"
                    value={formState.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={errors.category ? 'category-error' : undefined}
                    className={`${selectBase} ${
                      errors.category
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-500 dark:focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400'
                    }`}
                  >
                    <option value="">Select category</option>
                    {SCHEME_CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                </div>
                {errors.category && (
                  <p
                    id="category-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.category}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="md:col-span-3 md:pt-[22px]">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-navy-900/15 transition-all hover:-translate-y-0.5 hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-teal-500 dark:text-navy-950 dark:shadow-teal-500/15 dark:hover:bg-teal-400"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Checking Eligibility...</span>
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 text-teal-400 dark:text-navy-950" aria-hidden="true" />
                      <span>Find Eligible Schemes</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Category Presets */}
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Quick select category:
              </span>
              {SCHEME_CATEGORIES.slice(0, 4).map((cat) => {
                const active = formState.category === cat.value
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => handleChange('category', cat.value)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-navy-950'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-navy-950 dark:text-slate-300 dark:hover:bg-navy-800'
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>
          </form>

          {/* Search Output / Honest Status Area */}
          {searchStatus?.type === 'disconnected' && (
            <div
              role="status"
              className="mt-6 rounded-xl border border-navy-100 bg-navy-50/70 p-4 sm:p-5 dark:border-slate-700 dark:bg-navy-950/80"
            >
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  <p className="font-semibold text-navy-900 dark:text-white">
                    Backend Scheme-Matching Service Not Connected
                  </p>
                  <p>{searchStatus.message}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Selected criteria: <span className="font-medium">{formState.state}</span> ·{' '}
                    <span className="font-medium">
                      {EDUCATION_LEVELS.find((l) => l.value === formState.educationLevel)?.label}
                    </span>{' '}
                    ·{' '}
                    <span className="font-medium">
                      {SCHEME_CATEGORIES.find((c) => c.value === formState.category)?.label}
                    </span>
                    . No unverified or fabricated matches are shown.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="#featured-schemes"
                      className="text-xs font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300"
                    >
                      Browse Featured Opportunities
                    </a>
                    <Link
                      to="/signup?redirect=eligibility"
                      className="text-xs font-semibold text-navy-900 underline underline-offset-4 hover:text-navy-700 dark:text-slate-200 dark:hover:text-white"
                    >
                      Create Account for Full Matching
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {searchStatus?.type === 'error' && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Unable to fetch scheme matches</p>
                  <p className="mt-1">{searchStatus.message}</p>
                </div>
              </div>
            </div>
          )}

          {searchStatus?.type === 'results' && (
            <div className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-800">
              {searchStatus.results.length === 0 ? (
                <div
                  role="status"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700 dark:border-slate-700 dark:bg-navy-950/70 dark:text-slate-300"
                >
                  <p className="font-semibold text-navy-900 dark:text-white">
                    No matching schemes found
                  </p>
                  <p className="mt-1">
                    Try broadening your state or category filter, or explore official portals below.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="mb-4 text-sm font-semibold text-navy-900 dark:text-white">
                    Showing {searchStatus.results.length} verified matching scheme(s)
                  </p>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {searchStatus.results.map((scheme) => (
                      <SchemeCard
                        key={scheme.id}
                        scheme={scheme}
                        onViewDetails={onSelectScheme}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
