import { useEffect, useMemo, useState } from 'react'
import { AlertCircle, Loader2 } from 'lucide-react'
import { fetchFeaturedSchemes } from '../services/schemeService'
import { SchemeCard } from './SchemeCard'

export function FeaturedOpportunities({
  onSelectScheme,
  onOfficialLinkClick,
}) {
  const [schemes, setSchemes] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setLoading(true)
      setError('')
      try {
        const res = await fetchFeaturedSchemes(controller.signal)
        setSchemes(res.schemes)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Could not load featured opportunities.')
        }
      } finally {
        setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(schemes.map((s) => s.category)))
    return ['All', ...unique]
  }, [schemes])

  const visibleSchemes = useMemo(() => {
    if (activeCategory === 'All') return schemes
    return schemes.filter((s) => s.category === activeCategory)
  }, [schemes, activeCategory])

  return (
    <section
      id="featured-schemes"
      className="border-y border-slate-200/80 bg-slate-50/80 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-navy-900/40"
      aria-labelledby="featured-schemes-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-700 ring-1 ring-teal-200/70 dark:bg-teal-500/10 dark:text-teal-400 dark:ring-teal-500/30">
              Explore Opportunities
            </span>
            <h2
              id="featured-schemes-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white"
            >
              Featured Schemes
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Explore schemes, check who can apply, and visit official websites.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          {!loading && !error && categories.length > 1 && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter featured schemes">
              {categories.map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-navy-900 text-white shadow-xs dark:bg-teal-500 dark:text-navy-950'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-navy-900 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {loading && (
          <div className="mt-12 flex items-center justify-center gap-2 py-12 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Loader2 className="h-5 w-5 animate-spin text-teal-600 dark:text-teal-400" aria-hidden="true" />
            <span>Loading schemes...</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-8 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {visibleSchemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                onViewDetails={onSelectScheme}
                onOfficialLinkClick={onOfficialLinkClick}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
