import {
  Bookmark,
  CalendarClock,
  CheckSquare,
  ExternalLink,
  GraduationCap,
  Sparkles,
} from 'lucide-react'
import { FeatureCard } from './FeatureCard'

const FEATURES = [
  {
    title: 'Personalized scheme discovery',
    description:
      'Filter central and state opportunities around your state, education stage, and category.',
    icon: Sparkles,
  },
  {
    title: 'Eligibility checking',
    description:
      'Compare your profile criteria against documented scheme requirements before starting an application.',
    icon: CheckSquare,
  },
  {
    title: 'Scholarship exploration',
    description:
      'Browse educational scholarships across pre-matric, undergraduate, postgraduate, and research levels.',
    icon: GraduationCap,
  },
  {
    title: 'Official application links',
    description:
      'Navigate directly to verified government portals without intermediary forms or third-party detours.',
    icon: ExternalLink,
  },
  {
    title: 'Saved opportunities',
    description:
      'Bookmark promising schemes in your account so you can revisit requirements and documents anytime.',
    icon: Bookmark,
  },
  {
    title: 'Deadline tracking',
    description:
      'Keep track of verified closing dates when available so you can prioritize upcoming applications.',
    icon: CalendarClock,
  },
]

export function KeyFeatures() {
  return (
    <section
      id="features"
      className="bg-white py-20 sm:py-24 dark:bg-navy-950"
      aria-labelledby="key-features-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-700 ring-1 ring-teal-200/70 dark:bg-teal-500/10 dark:text-teal-400 dark:ring-teal-500/30">
            Platform Capabilities
          </span>
          <h2
            id="key-features-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white"
          >
            Built for Clarity and Confidence
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Focused tools that help students and citizens locate relevant public schemes faster.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
