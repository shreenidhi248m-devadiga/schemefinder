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
    title: 'Find schemes for you',
    description: 'Filter schemes by your state, education, and needs.',
    icon: Sparkles,
  },
  {
    title: 'Check who can apply',
    description: 'Review each scheme’s rules before you apply.',
    icon: CheckSquare,
  },
  {
    title: 'Find scholarships',
    description: 'Explore scholarships for school, college, and research.',
    icon: GraduationCap,
  },
  {
    title: 'Official links',
    description: 'Go straight to government websites to apply.',
    icon: ExternalLink,
  },
  {
    title: 'Save schemes',
    description: 'Bookmark schemes to find them again later.',
    icon: Bookmark,
  },
  {
    title: 'Check deadlines',
    description: 'See closing dates when they are available.',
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
            What You Can Do
          </span>
          <h2
            id="key-features-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white"
          >
            Find Help with Less Hassle
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Simple tools help you find schemes and scholarships.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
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
