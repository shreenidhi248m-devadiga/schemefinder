import { CalendarCheck2, ExternalLink, FileWarning, ShieldAlert } from 'lucide-react'

const REFERENCE_PORTALS = [
  {
    name: 'myScheme — National Platform for Government Schemes',
    url: 'https://www.myscheme.gov.in/',
    verifiedLabel: 'Reference portal link',
  },
  {
    name: 'National Scholarship Portal (NSP)',
    url: 'https://scholarships.gov.in/',
    verifiedLabel: 'Reference portal link',
  },
  {
    name: 'National Career Service (NCS)',
    url: 'https://www.ncs.gov.in/',
    verifiedLabel: 'Reference portal link',
  },
]

export function TrustTransparency() {
  return (
    <section
      id="about"
      className="border-t border-slate-200/80 bg-slate-50/70 py-20 sm:py-24"
      aria-labelledby="trust-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Explanation */}
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-600">
              Trust &amp; Transparency
            </span>
            <h2
              id="trust-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            >
              Clear Information. Direct Official Sources.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              SchemeFinder AI helps students and citizens discover government schemes and
              scholarships that may fit their profile. We organize public scheme information to
              simplify discovery, <strong className="font-semibold text-navy-900">but we do not guarantee approval</strong> — final
              eligibility verification and disbursement decisions rest solely with the
              administering government department or institution.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2.5 text-sm font-bold text-navy-900">
                  <ShieldAlert className="h-5 w-5 text-teal-600" aria-hidden="true" />
                  <span>Independent Platform</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  SchemeFinder AI is an independent discovery platform and does not claim government
                  affiliation, endorsement, or official agency status.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2.5 text-sm font-bold text-navy-900">
                  <FileWarning className="h-5 w-5 text-teal-600" aria-hidden="true" />
                  <span>Verified Dates &amp; Attribution</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Whenever scheme records are verified from official sources, we display the
                  official source link and the date information was last verified.
                </p>
              </div>
            </div>
          </div>

          {/* Right Official Source Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="font-display text-base font-bold text-navy-900">
                  Official Source Directory
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
                  <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Direct .gov.in Links
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                Always confirm active circulars, income limits, and application windows directly on
                the official portal before applying:
              </p>

              <ul className="mt-4 space-y-3">
                {REFERENCE_PORTALS.map((portal) => (
                  <li key={portal.url}>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 transition-colors hover:border-teal-300 hover:bg-teal-50/40"
                    >
                      <div>
                        <p className="text-sm font-semibold text-navy-900 group-hover:text-teal-700">
                          {portal.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {portal.url.replace('https://', '')} · {portal.verifiedLabel}
                        </p>
                      </div>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-teal-600"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                Scheme-level &ldquo;Last verified&rdquo; timestamps are displayed on live records
                synced from the backend verification pipeline.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
