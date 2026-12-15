import { ClipboardList, SearchCheck, Send } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    title: 'Add Your Details',
    description: 'Choose your location, education, and other details.',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Find Schemes',
    description: 'See schemes that may fit you and check who can apply.',
    icon: SearchCheck,
  },
  {
    number: '03',
    title: 'Apply on the Official Website',
    description: 'Check the rules and apply through the official website.',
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
            Three Simple Steps
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white"
          >
            How It Works
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Follow three simple steps to find and apply for schemes.
          </p>
        </div>

        <div className="relative mx-auto mt-10 max-w-5xl">
          {/* Desktop connector line behind step cards */}
          <div
            className="pointer-events-none absolute top-10 right-20 left-20 hidden h-px bg-gradient-to-r from-slate-200 via-teal-400/70 to-slate-200 md:block dark:from-slate-800 dark:via-teal-500/50 dark:to-slate-800"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
            {STEPS.map((step) => {
              const Icon = step.icon
              return (
                <article
                  key={step.number}
                  className="group relative overflow-hidden rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400/80 hover:shadow-md dark:border-slate-800 dark:bg-navy-900 dark:hover:border-teal-500/60"
                >
                  {/* Subtle top hover accent */}
                  <div
                    className="absolute inset-x-0 top-0 h-1 bg-transparent transition-colors group-hover:bg-teal-500"
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-teal-400 shadow-sm transition-colors group-hover:bg-teal-600 group-hover:text-white dark:bg-teal-500/15 dark:text-teal-400 dark:ring-1 dark:ring-teal-500/30 dark:group-hover:bg-teal-500 dark:group-hover:text-navy-950">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-2xl font-extrabold tracking-tight text-slate-200 transition-colors group-hover:text-teal-500/40 dark:text-navy-800 dark:group-hover:text-teal-400/30">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-base font-bold text-navy-900 dark:text-white">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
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
