import { ShieldCheck } from 'lucide-react'

const PORTAL_REFERENCES = [
  'National Scholarship Portal',
  'myScheme India',
  'PM-KISAN',
  'Ayushman Bharat PM-JAY',
  'PM Mudra Yojana',
]

export function Hero({ children }) {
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
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-navy-50/70 via-white to-white dark:border-slate-800/80 dark:from-navy-950 dark:via-navy-950 dark:to-navy-900/70"
    >
      {/* Subtle architectural grid lines with radial mask */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] [background-size:48px_48px] opacity-35 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_78%)] dark:bg-[linear-gradient(to_right,#132d52_1px,transparent_1px),linear-gradient(to_bottom,#132d52_1px,transparent_1px)] dark:opacity-35"
        aria-hidden="true"
      />

      {/* Ambient top glow */}
      <div
        className="pointer-events-none absolute -top-36 left-1/2 h-96 w-[52rem] -translate-x-1/2 rounded-full bg-teal-500/12 blur-3xl dark:bg-teal-500/18"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-16 text-center sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/95 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal-800 shadow-xs backdrop-blur-xs dark:border-teal-500/30 dark:bg-navy-900/90 dark:text-teal-300">
          <span className="h-2 w-2 rounded-full bg-teal-500" aria-hidden="true" />
          <ShieldCheck className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <span>Government schemes and scholarships</span>
        </div>

        {/* Hero Headline */}
        <h1 className="mx-auto mt-7 max-w-4xl font-display text-4xl font-extrabold tracking-[-0.03em] text-navy-900 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08] dark:text-white">
          Find schemes and scholarships that fit you.{' '}
          <span className="bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] dark:from-teal-400 dark:to-teal-300">
            Start here.
          </span>
        </h1>

        {/* Supporting Text */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          Find scholarships and government help based on your location, education, and needs.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row sm:items-center">
          <a
            href="#featured-schemes"
            onClick={scrollToFeatured}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-navy-900 shadow-xs transition-all hover:-translate-y-0.5 hover:border-navy-700/30 hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-900/90 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-navy-800"
          >
            Explore Schemes
          </a>
        </div>
      </div>

      {children}

      <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-20 text-center sm:px-6 sm:pb-24 lg:px-8 lg:pb-28">
        {/* Recognized Public Portals Strip */}
        <div className="mx-auto max-w-4xl border-t border-slate-200/70 pt-6 dark:border-slate-800/70">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
            Official websites
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {PORTAL_REFERENCES.map((portal) => (
              <span key={portal} className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-teal-500" aria-hidden="true" />
                {portal}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
