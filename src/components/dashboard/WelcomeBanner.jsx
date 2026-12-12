import { ArrowRight, CheckCircle2, Compass, SlidersHorizontal } from 'lucide-react'

export function WelcomeBanner({ onFindSchemes, onUpdateProfile, completionPercent = 0 }) {
  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-navy-800/40 bg-gradient-to-br from-navy-950 via-navy-900 to-[#0C2F3E] p-6 text-white shadow-lg sm:p-8"
      aria-labelledby="welcome-hero-heading"
    >
      {/* Subtle architectural glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-teal-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-300 ring-1 ring-teal-400/30">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Personalized Opportunity Workspace</span>
          </span>

          <h2
            id="welcome-hero-heading"
            className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
          >
            Your Next Opportunity Starts Here.
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Discover government schemes and scholarships that match your profile and goals.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onFindSchemes}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-sm transition-all hover:bg-teal-400"
            >
              <span>Find My Schemes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onUpdateProfile}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15"
            >
              <SlidersHorizontal className="h-4 w-4 text-teal-300" aria-hidden="true" />
              <span>Update Eligibility Profile</span>
            </button>
          </div>
        </div>

        {/* Tasteful Companion Product Graphic */}
        <div className="hidden lg:col-span-4 lg:block" aria-hidden="true">
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-semibold text-white">Profile Readiness</span>
              <span className="font-bold text-teal-300">{completionPercent}%</span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-teal-400 transition-all duration-300"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
            <div className="mt-4 space-y-2 text-[11px] text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-400" />
                <span>Verified official portal attribution</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-400" />
                <span>Self-managed application tracking</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
