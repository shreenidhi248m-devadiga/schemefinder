import { useEffect, useState } from 'react'
import { AlertCircle, Info, Loader2 } from 'lucide-react'
import { fetchFeaturedSchemes } from '../services/schemeService'
import { SchemeCard } from './SchemeCard'

export function FeaturedOpportunities({ onSelectScheme }) {
  const [schemes, setSchemes] = useState([])
  const [dataSource, setDataSource] = useState('sample')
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
        setDataSource(res.source)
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

  return (
    <section
      id="featured-schemes"
      className="border-y border-slate-200/80 bg-slate-50/70 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-navy-900/40"
      aria-labelledby="featured-schemes-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Explore Opportunities
            </span>
            <h2
              id="featured-schemes-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white"
            >
              Featured Opportunities
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Review scheme categories, general applicant profiles, and direct official source
              links.
            </p>
          </div>
        </div>

        {/* Honest Sample Data Disclosure when backend is not connected */}
        {dataSource === 'sample' && !loading && !error && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 text-xs text-amber-900 sm:text-sm dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <p>
              <strong>Sample Preview Mode:</strong> Displaying clearly labelled sample entries
              linking to official government portals while no live backend is connected. No
              deadlines or unverified eligibility rules are fabricated.
            </p>
          </div>
        )}

        {loading && (
          <div className="mt-12 flex items-center justify-center gap-2 py-12 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Loader2 className="h-5 w-5 animate-spin text-teal-600 dark:text-teal-400" aria-hidden="true" />
            <span>Loading featured opportunities...</span>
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
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {schemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                onViewDetails={onSelectScheme}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
