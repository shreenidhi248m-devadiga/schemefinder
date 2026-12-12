import { useEffect, useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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
import { useAuth } from '../context/AuthContext'
import { SchemeCard } from './SchemeCard'
import { AuthModal } from './AuthModal'

export function EligibilitySearch({ onSelectScheme }) {
  const navigate = useNavigate()
  const { isAuthenticated, pendingSearch, setPendingSearch, clearPendingSearch } = useAuth()

  const [formState, setFormState] = useState(() => ({
    state: pendingSearch?.state || '',
    educationLevel: pendingSearch?.educationLevel || '',
    category: pendingSearch?.category || '',
  }))
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [searchStatus, setSearchStatus] = useState(null)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const abortRef = useRef(null)

  useEffect(() => {
    if (pendingSearch) {
      setFormState({
        state: pendingSearch.state || '',
        educationLevel: pendingSearch.educationLevel || '',
        category: pendingSearch.category || '',
      })
    }
  }, [pendingSearch])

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

  const executeSearch = async (criteria) => {
    if (abortRef.current) {
      abortRef.current.abort()
    }
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    setSearchStatus(null)

    try {
      const response = await searchEligibleSchemes(criteria, controller.signal)
      clearPendingSearch()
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    if (!isAuthenticated) {
      setPendingSearch(formState)
      setAuthModalOpen(true)
      return
    }

    await executeSearch(formState)
  }

  const selectBase =
    'w-full appearance-none rounded-xl border bg-white py-3 pr-10 pl-3.5 text-sm font-medium text-navy-900 shadow-xs transition-all hover:border-teal-500/60 focus:bg-white focus:outline-none focus:ring-2 dark:bg-navy-950/90 dark:text-slate-100 dark:hover:border-teal-400/50 dark:focus:bg-navy-950'

  return (
    <section
      id="eligibility-search"
      className="relative z-10 mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8"
      aria-labelledby="eligibility-search-heading"
    >
      <div className="relative overflow-hidden rounded-2xl border border-teal-200/70 bg-gradient-to-br from-[#EDF5FD] via-[#F8FBFF] to-[#E6FAF5] shadow-2xl shadow-navy-900/10 ring-1 ring-navy-900/5 dark:border-teal-500/25 dark:from-navy-900 dark:via-[#0D2342] dark:to-[#0B2E3C] dark:shadow-black/45 dark:ring-white/10">
        {/* Soft Ambient Corner Shading */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-500/15"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-navy-700/10 blur-3xl dark:bg-navy-700/30"
          aria-hidden="true"
        />

        {/* Top Navy-Teal Architectural Accent Strip */}
        <div
          className="relative h-1.5 w-full bg-gradient-to-r from-navy-900 via-teal-500 to-navy-900 dark:from-teal-500 dark:via-teal-300 dark:to-navy-700"
          aria-hidden="true"
        />

        {/* Shaded Header Band */}
        <div className="relative flex flex-col justify-between gap-4 border-b border-navy-900/10 bg-white/50 px-6 py-5 backdrop-blur-xs sm:flex-row sm:items-center sm:px-8 lg:px-9 dark:border-slate-700/60 dark:bg-white/[0.03]">
          <div className="flex items-start gap-3.5">
            <span
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 to-teal-700 text-teal-300 shadow-sm sm:inline-flex dark:from-teal-500/25 dark:to-teal-500/10 dark:text-teal-300 dark:ring-1 dark:ring-teal-400/30"
              aria-hidden="true"
            >
              <SlidersHorizontal className="h-5 w-5" />
            </span>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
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
          <span className="inline-flex w-fit items-center rounded-full border border-teal-200/80 bg-white/85 px-3 py-1 text-xs font-semibold text-navy-800 shadow-2xs dark:border-slate-700 dark:bg-navy-950/80 dark:text-slate-200">
            All 3 fields required
          </span>
        </div>

        <div className="relative p-6 sm:p-8 lg:p-9">
          <form onSubmit={handleSubmit} noValidate>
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 via-navy-800 to-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-navy-900/20 transition-all hover:-translate-y-0.5 hover:from-navy-800 hover:to-teal-600 disabled:cursor-not-allowed disabled:opacity-70 dark:from-teal-500 dark:via-teal-400 dark:to-teal-400 dark:text-navy-950 dark:shadow-teal-500/20 dark:hover:from-teal-400 dark:hover:to-teal-300"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Checking Eligibility...</span>
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 text-teal-300 dark:text-navy-950" aria-hidden="true" />
                      <span>Find Eligible Schemes</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Category Presets */}
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-navy-900/10 pt-4 dark:border-slate-700/60">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Quick select category:
              </span>
              {SCHEME_CATEGORIES.slice(0, 4).map((cat) => {
                const active = formState.category === cat.value
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => handleChange('category', cat.value)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-navy-900 to-teal-700 text-white shadow-xs dark:from-teal-500 dark:to-teal-400 dark:text-navy-950'
                        : 'bg-white/90 text-navy-800 ring-1 ring-slate-200/90 hover:bg-teal-50 hover:text-teal-800 hover:ring-teal-300 dark:bg-navy-950/80 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-navy-800 dark:hover:ring-teal-500/40'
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

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        criteria={formState}
        onAuthSuccess={() => {
          setAuthModalOpen(false)
          navigate('/dashboard/find-schemes')
        }}
      />
    </section>
  )
}
