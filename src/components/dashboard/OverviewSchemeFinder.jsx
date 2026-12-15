import { useEffect, useState } from 'react'
import { ArrowRight, BookOpen, ChevronDown, GraduationCap, Layers, MapPin, Search, SlidersHorizontal } from 'lucide-react'
import { EDUCATION_LEVELS, SCHEME_CATEGORIES, STATES_AND_UTS } from '../../data/options'

const POPULAR_CATEGORIES = ['scholarships', 'skills', 'welfare', 'agriculture']

export function OverviewSchemeFinder({
  initialState = '',
  initialEducationLevel = '',
  initialCategory = '',
  onSearch,
  onShowAllSchemes,
}) {
  const [state, setState] = useState(initialState)
  const [educationLevel, setEducationLevel] = useState(initialEducationLevel)
  const [category, setCategory] = useState(initialCategory)
  const [error, setError] = useState('')

  useEffect(() => {
    setState(initialState)
  }, [initialState])

  useEffect(() => {
    setEducationLevel(initialEducationLevel)
  }, [initialEducationLevel])

  useEffect(() => {
    setCategory(initialCategory)
  }, [initialCategory])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!state || !educationLevel || !category) {
      setError('Choose your state, education level, and scheme type.')
      return
    }

    setError('')
    onSearch({ state, educationLevel, category })
  }

  const selectClass =
    'mt-2 block w-full appearance-none rounded-xl border border-slate-300 bg-white py-3 pr-10 pl-3.5 text-sm font-medium text-navy-900 shadow-xs transition-all hover:border-teal-500/60 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950/90 dark:text-slate-100 dark:hover:border-teal-400/50 dark:focus:border-teal-400'

  return (
    <section
      className="overflow-hidden rounded-2xl border border-teal-300/70 bg-gradient-to-br from-[#E1ECF8] via-[#EEF4FB] to-[#D8F3ED] p-4 shadow-xl shadow-navy-900/10 ring-1 ring-navy-900/5 sm:p-6 dark:border-teal-500/25 dark:from-navy-900 dark:via-[#0D2342] dark:to-[#0B2E3C] dark:shadow-black/30 dark:ring-white/10"
      aria-labelledby="overview-scheme-finder-title"
    >
      {/* Header Banner matching Login Page */}
      <div className="relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-teal-700 px-5 py-4 text-white shadow-lg shadow-navy-900/15 sm:flex-row sm:items-center sm:px-6 dark:from-navy-800 dark:via-navy-800 dark:to-teal-800">
        <div className="flex items-center gap-3.5">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
            <SlidersHorizontal className="h-5 w-5 text-teal-300" aria-hidden="true" />
          </span>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-200">
              Check for schemes
            </span>
            <h2
              id="overview-scheme-finder-title"
              className="mt-0.5 font-display text-lg font-bold tracking-tight text-white sm:text-xl"
            >
              Find Schemes for You
            </h2>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex w-fit items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-teal-100">
            Fill all 3 fields
          </span>
          {onShowAllSchemes && (
            <button
              type="button"
              onClick={onShowAllSchemes}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-teal-400 px-4 py-2 text-xs font-bold text-navy-950 shadow-md shadow-black/15 transition-all hover:-translate-y-0.5 hover:bg-teal-300 active:translate-y-0"
            >
              <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>View All Scholarships &amp; Schemes</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="pt-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
          <div>
            <label
              htmlFor="overview-finder-state"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-navy-900 dark:text-slate-200"
            >
              <MapPin className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              State
              <span className="text-rose-600 dark:text-rose-400" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative">
              <select
                id="overview-finder-state"
                value={state}
                onChange={(event) => setState(event.target.value)}
                className={selectClass}
                required
              >
                <option value="">Choose your state</option>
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
          </div>

          <div>
            <label
              htmlFor="overview-finder-education"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-navy-900 dark:text-slate-200"
            >
              <BookOpen className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              Education level
              <span className="text-rose-600 dark:text-rose-400" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative">
              <select
                id="overview-finder-education"
                value={educationLevel}
                onChange={(event) => setEducationLevel(event.target.value)}
                className={selectClass}
                required
              >
                <option value="">Choose your level</option>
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
          </div>

          <div>
            <label
              htmlFor="overview-finder-category"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-navy-900 dark:text-slate-200"
            >
              <Layers className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              Scheme type
              <span className="text-rose-600 dark:text-rose-400" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative">
              <select
                id="overview-finder-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className={selectClass}
                required
              >
                <option value="">Choose a type</option>
                {SCHEME_CATEGORIES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 via-navy-800 to-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-navy-900/15 transition-all hover:-translate-y-0.5 hover:from-navy-800 hover:to-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:from-teal-500 dark:via-teal-400 dark:to-teal-400 dark:text-navy-950 dark:hover:from-teal-400 dark:hover:to-teal-300"
          >
            <Search className="h-4 w-4 text-teal-300 dark:text-navy-950" aria-hidden="true" />
            <span>Find Schemes</span>
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-xs font-medium text-rose-700 dark:text-rose-300">
            {error}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-navy-900/10 pt-4 dark:border-slate-700/70">
          <span className="mr-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            Popular types:
          </span>
          {POPULAR_CATEGORIES.map((value) => {
            const item = SCHEME_CATEGORIES.find((categoryOption) => categoryOption.value === value)
            if (!item) return null
            const active = category === value
            return (
              <button
                key={value}
                type="button"
                onClick={() => setCategory(value)}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-navy-900 to-teal-700 text-white shadow-xs dark:from-teal-500 dark:to-teal-400 dark:text-navy-950'
                    : 'bg-white/90 text-navy-800 ring-1 ring-slate-200/90 hover:bg-teal-50 hover:text-teal-800 hover:ring-teal-300 dark:bg-navy-950/80 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-navy-800 dark:hover:ring-teal-500/40'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </form>
    </section>
  )
}
