import { useEffect, useState } from 'react'
import { BookOpen, Layers, MapPin, Search, SlidersHorizontal } from 'lucide-react'
import { EDUCATION_LEVELS, SCHEME_CATEGORIES, STATES_AND_UTS } from '../../data/options'

const POPULAR_CATEGORIES = ['scholarships', 'skills', 'welfare', 'agriculture']

export function OverviewSchemeFinder({
  initialState = '',
  initialEducationLevel = '',
  initialCategory = '',
  onSearch,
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
    'mt-2 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-navy-900 shadow-xs focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100 dark:focus:border-teal-400'

  return (
    <section
      className="overflow-hidden rounded-2xl border border-teal-200/80 bg-gradient-to-br from-slate-50 via-white to-teal-50 shadow-sm dark:border-teal-500/25 dark:from-navy-900 dark:via-navy-900 dark:to-[#0B2E3C]"
      aria-labelledby="overview-scheme-finder-title"
    >
      <div className="h-1.5 bg-gradient-to-r from-navy-900 via-teal-500 to-navy-900 dark:from-teal-500 dark:via-teal-300 dark:to-navy-700" />
      <div className="border-b border-slate-200/80 bg-white/70 px-5 py-4 sm:px-6 dark:border-slate-700/70 dark:bg-white/[0.03]">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-300 shadow-sm dark:bg-teal-500/15 dark:text-teal-300">
            <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              Check for schemes
            </span>
            <h2
              id="overview-scheme-finder-title"
              className="font-display text-lg font-bold text-navy-900 dark:text-white"
            >
              Find Schemes for You
            </h2>
          </div>
          <span className="ml-auto hidden rounded-full border border-teal-200 bg-white/80 px-3 py-1 text-[11px] font-semibold text-navy-800 sm:inline-flex dark:border-slate-700 dark:bg-navy-950 dark:text-slate-200">
            Fill all 3 fields
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
          <div>
            <label
              htmlFor="overview-finder-state"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200"
            >
              <MapPin className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              State
              <span className="text-rose-600" aria-hidden="true">*</span>
            </label>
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
          </div>

          <div>
            <label
              htmlFor="overview-finder-education"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200"
            >
              <BookOpen className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              Education level
              <span className="text-rose-600" aria-hidden="true">*</span>
            </label>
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
          </div>

          <div>
            <label
              htmlFor="overview-finder-category"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200"
            >
              <Layers className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              Scheme type
              <span className="text-rose-600" aria-hidden="true">*</span>
            </label>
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
          </div>

          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:from-teal-500 dark:to-teal-600 dark:text-navy-950"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Find Schemes</span>
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-xs font-medium text-rose-700 dark:text-rose-300">
            {error}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-700/70">
          <span className="mr-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            Popular types:
          </span>
          {POPULAR_CATEGORIES.map((value) => {
            const item = SCHEME_CATEGORIES.find((categoryOption) => categoryOption.value === value)
            if (!item) return null
            return (
              <button
                key={value}
                type="button"
                onClick={() => setCategory(value)}
                aria-pressed={category === value}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  category === value
                    ? 'border-teal-500 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-500/15 dark:text-teal-200'
                    : 'border-slate-200 bg-white text-navy-800 hover:border-teal-400 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-teal-400'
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
