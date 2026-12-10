import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function FinalCTA() {
  return (
    <section
      className="bg-white py-16 sm:py-20 dark:bg-navy-950"
      aria-labelledby="final-cta-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-navy-800/40 bg-navy-900 px-6 py-14 text-center shadow-xl sm:px-12 sm:py-16 dark:border-slate-700/60 dark:bg-navy-900">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-teal-500/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2
              id="final-cta-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Your Next Opportunity Starts Here.
            </h2>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              Create your free account and discover opportunities that may be right for you.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                to="/signup"
                className="group inline-flex items-center gap-2 rounded-xl bg-teal-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-teal-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Get Started Free</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
