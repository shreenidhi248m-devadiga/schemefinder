import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Landmark, ShieldCheck, SlidersHorizontal } from 'lucide-react'

const TRUST_HIGHLIGHTS = [
  {
    label: 'Source Transparency',
    value: 'Direct Official Portals',
    icon: Landmark,
  },
  {
    label: 'Matching Focus',
    value: 'State & Education Filters',
    icon: SlidersHorizontal,
  },
  {
    label: 'Clear Guidance',
    value: 'No Unverified Claims',
    icon: BadgeCheck,
  },
]

export function Hero() {
  const scrollToFeatured = (e) => {
    e.preventDefault()
    const el = document.getElementById('featured-schemes')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-slate-50/40 dark:border-slate-800/80 dark:from-navy-950 dark:via-navy-950 dark:to-navy-900/60"
    >
      {/* Subtle architectural dot-grid with smooth radial fade */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:26px_26px] opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)] dark:bg-[radial-gradient(#1e3a5f_1px,transparent_1px)] dark:opacity-55"
        aria-hidden="true"
      />

      {/* Refined ambient teal & navy top spotlight */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-500/15"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 pt-16 pb-20 text-center sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-24 lg:pb-28">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/90 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal-700 shadow-xs backdrop-blur-xs dark:border-teal-500/30 dark:bg-navy-900/90 dark:text-teal-300">
          <ShieldCheck className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <span>Independent Scheme &amp; Scholarship Discovery</span>
        </div>

        {/* Hero Headline */}
        <h1 className="mx-auto mt-7 max-w-4xl font-display text-4xl font-extrabold tracking-[-0.025em] text-navy-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] dark:text-white">
          Find the Right Government Schemes.{' '}
          <span className="text-teal-600 dark:text-teal-400">Unlock Your Opportunities.</span>
        </h1>

        {/* Supporting Text */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          Discover scholarships and government benefits that match your eligibility, education, and
          needs — all in one place.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row sm:items-center">
          <Link
            to="/signup?redirect=eligibility"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-navy-900/15 ring-1 ring-navy-900 transition-all hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:bg-teal-500 dark:text-navy-950 dark:shadow-teal-500/15 dark:ring-teal-400 dark:hover:bg-teal-400"
          >
            <span>Find My Schemes</span>
            <ArrowRight
              className="h-4 w-4 text-teal-400 transition-transform group-hover:translate-x-0.5 dark:text-navy-950"
              aria-hidden="true"
            />
          </Link>

          <a
            href="#featured-schemes"
            onClick={scrollToFeatured}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/95 px-7 py-3.5 text-sm font-semibold text-navy-900 shadow-xs transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-900/90 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-navy-800"
          >
            Explore Opportunities
          </a>
        </div>

        {/* Structured Trust Bar */}
        <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-3.5 sm:grid-cols-3">
          {TRUST_HIGHLIGHTS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/85 px-4 py-3.5 text-left shadow-xs backdrop-blur-xs dark:border-slate-800 dark:bg-navy-900/75"
              >
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 ring-1 ring-teal-200/70 dark:bg-teal-500/15 dark:text-teal-400 dark:ring-teal-500/30"
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-navy-900 dark:text-slate-100">
                    {item.value}
                  </dd>
                </div>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
