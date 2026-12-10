import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Filter,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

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
      className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-slate-50/90 via-white to-white"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal-700">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
              <span>Independent Scheme &amp; Scholarship Discovery</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl lg:leading-[1.12]">
              Find the Right Government Schemes.{' '}
              <span className="text-teal-600">Unlock Your Opportunities.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover scholarships and government benefits that match your eligibility, education,
              and needs — all in one place.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/signup?redirect=eligibility"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
              >
                Find My Schemes
                <ArrowRight className="h-4 w-4 text-teal-400" aria-hidden="true" />
              </Link>

              <a
                href="#featured-schemes"
                onClick={scrollToFeatured}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 shadow-xs transition-all hover:border-slate-400 hover:bg-slate-50"
              >
                Explore Opportunities
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-7 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Source Transparency
                </dt>
                <dd className="mt-1 text-sm font-semibold text-navy-900">
                  Direct Official Portals
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Matching Focus
                </dt>
                <dd className="mt-1 text-sm font-semibold text-navy-900">
                  State &amp; Education Filters
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Clear Guidance
                </dt>
                <dd className="mt-1 text-sm font-semibold text-navy-900">
                  No Unverified Claims
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Dashboard Preview */}
          <div className="lg:col-span-6">
            <div
              className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xl shadow-navy-900/5 sm:p-6"
              aria-label="SchemeFinder AI eligibility dashboard preview"
            >
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-500" aria-hidden="true" />
                  <span className="ml-2 text-xs font-semibold text-navy-900">
                    Eligibility Workspace
                  </span>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                  Interface Preview
                </span>
              </div>

              {/* Active Profile Filter Summary */}
              <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-navy-900">
                    <Filter className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                    <span>Sample Profile Criteria</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-700">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Structured Screening
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700">
                    State: All India / State
                  </span>
                  <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700">
                    Level: Undergraduate
                  </span>
                  <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700">
                    Category: Scholarships
                  </span>
                </div>
              </div>

              {/* Preview Cards */}
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-teal-200/80 bg-teal-50/40 p-4 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-semibold text-teal-800">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Criteria Check Ready
                      </span>
                      <h2 className="mt-2 font-display text-sm font-bold text-navy-900">
                        National Scholarship Portal Listings
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Central &amp; State student schemes indexed with direct official portal
                        links.
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg border border-slate-200 bg-white p-2 text-slate-500">
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-teal-200/60 pt-2.5 text-[11px] text-slate-600">
                    <span>Source: scholarships.gov.in</span>
                    <span className="font-medium text-navy-800">Verify dates on portal</span>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center rounded-full bg-navy-50 px-2 py-0.5 text-[11px] font-semibold text-navy-800">
                        Citizen Welfare Directory
                      </span>
                      <h2 className="mt-2 font-display text-sm font-bold text-navy-900">
                        myScheme National Discovery Portal
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Cross-check eligibility requirements and required documents before applying.
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-500">
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
                    <span>Source: myscheme.gov.in</span>
                    <span>Official reference link</span>
                  </div>
                </div>
              </div>

              {/* Footer Disclaimer inside Preview */}
              <p className="mt-4 text-center text-[11px] text-slate-500">
                Illustrative UI preview. Approval is determined solely by the administering
                authority.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
