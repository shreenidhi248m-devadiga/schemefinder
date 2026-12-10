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
    <section id="how-it-works" className="bg-white py-20 sm:py-24" aria-labelledby="how-it-works-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-teal-600">
            Simple, Guided Workflow
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
          >
            How It Works
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Go from scattered portals to clear, structured scheme discovery in three straightforward steps.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
                className="group relative rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-teal-400 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-bold tracking-widest text-teal-700">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold text-navy-900">
                  {step.number} — {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
