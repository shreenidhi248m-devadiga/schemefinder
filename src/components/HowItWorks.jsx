import { ClipboardList, SearchCheck, Send } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    title: 'Share Your Details',
    description:
      'Enter your education, location, and other relevant eligibility information.',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Discover Matches',
    description:
      'Find schemes that may match your details and review their eligibility requirements.',
    icon: SearchCheck,
  },
  {
    number: '03',
    title: 'Apply with Confidence',
    description:
      'Review official information and follow the official application link.',
    icon: Send,
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-20 sm:py-24 dark:bg-navy-950"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-700 ring-1 ring-teal-200/70 dark:bg-teal-500/10 dark:text-teal-400 dark:ring-teal-500/30">
            Simple, Guided Workflow
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white"
          >
            How It Works
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Go from scattered portals to clear, structured scheme discovery in three straightforward
            steps.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Desktop connector line behind step cards */}
          <div
            className="pointer-events-none absolute top-14 right-24 left-24 hidden h-px bg-gradient-to-r from-slate-200 via-teal-400/70 to-slate-200 md:block dark:from-slate-800 dark:via-teal-500/50 dark:to-slate-800"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {STEPS.map((step) => {
              const Icon = step.icon
              return (
                <article
                  key={step.number}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-teal-400/80 hover:shadow-lg dark:border-slate-800 dark:bg-navy-900 dark:hover:border-teal-500/60"
                >
                  {/* Subtle top hover accent */}
                  <div
                    className="absolute inset-x-0 top-0 h-1 bg-transparent transition-colors group-hover:bg-teal-500"
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-teal-400 shadow-sm transition-colors group-hover:bg-teal-600 group-hover:text-white dark:bg-teal-500/15 dark:text-teal-400 dark:ring-1 dark:ring-teal-500/30 dark:group-hover:bg-teal-500 dark:group-hover:text-navy-950">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-3xl font-extrabold tracking-tight text-slate-200 transition-colors group-hover:text-teal-500/40 dark:text-navy-800 dark:group-hover:text-teal-400/30">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold text-navy-900 dark:text-white">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
