import { CalendarCheck2, ExternalLink, FileWarning, ShieldAlert } from 'lucide-react'

const REFERENCE_PORTALS = [
  {
    name: 'myScheme — National Platform for Government Schemes',
    url: 'https://www.myscheme.gov.in/',
    verifiedLabel: 'Official site',
  },
  {
    name: 'National Scholarship Portal (NSP)',
    url: 'https://scholarships.gov.in/',
    verifiedLabel: 'Official site',
  },
  {
    name: 'National Career Service (NCS)',
    url: 'https://www.ncs.gov.in/',
    verifiedLabel: 'Official site',
  },
]

export function TrustTransparency() {
  return (
    <section
      id="about"
      className="border-t border-slate-200/80 bg-slate-50/80 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-navy-900/40"
      aria-labelledby="trust-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Explanation */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-700 ring-1 ring-teal-200/70 dark:bg-teal-500/10 dark:text-teal-400 dark:ring-teal-500/30">
              Trust &amp; Transparency
            </span>
            <h2
              id="trust-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white"
            >
              Clear Information. Official Links.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              SchemeFinder AI helps people find government schemes and scholarships. We gather
              public information to make them easier to explore,{' '}
              <strong className="font-semibold text-navy-900 dark:text-white">
                but we cannot promise approval
              </strong>{' '}
              . The government office or organization running the scheme makes the final decision.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-navy-900">
                <div className="flex items-center gap-2.5 text-sm font-bold text-navy-900 dark:text-white">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-400">
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>Independent site</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  SchemeFinder AI is not run, approved, or supported by a government office.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-navy-900">
                <div className="flex items-center gap-2.5 text-sm font-bold text-navy-900 dark:text-white">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-400">
                    <FileWarning className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>Checked information</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  We show the official link and the date we last checked scheme details.
                </p>
              </div>
            </div>
          </div>

          {/* Right Official Source Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md dark:border-slate-800 dark:bg-navy-900">
              <div className="flex items-center justify-between bg-navy-900 px-6 py-4 text-white dark:bg-navy-950">
                <h3 className="font-display text-base font-bold">Official Websites</h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-2.5 py-1 text-[11px] font-semibold text-teal-300 ring-1 ring-teal-400/30">
                  <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Direct links
                </span>
              </div>

              <div className="p-6">
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Check the latest rules, income limits, and dates on the official website before
                  you apply:
                </p>

                <ul className="mt-4 space-y-3">
                  {REFERENCE_PORTALS.map((portal) => (
                    <li key={portal.url}>
                      <a
                        href={portal.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 transition-all hover:border-teal-400 hover:bg-teal-50/40 dark:border-slate-700/80 dark:bg-navy-950/60 dark:hover:border-teal-500/60 dark:hover:bg-navy-800/80"
                      >
                        <div>
                          <p className="text-sm font-semibold text-navy-900 group-hover:text-teal-700 dark:text-slate-100 dark:group-hover:text-teal-300">
                            {portal.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {portal.url.replace('https://', '')} · {portal.verifiedLabel}
                          </p>
                        </div>
                        <ExternalLink
                          className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-teal-600 dark:group-hover:text-teal-400"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  “Verified” shows when we last checked a scheme’s rules and official link.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
