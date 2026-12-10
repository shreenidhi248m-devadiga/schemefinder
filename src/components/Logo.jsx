import { Compass } from 'lucide-react'

export function Logo({ dark = false, size = 'md' }) {
  const iconBoxSize = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-xl'
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
  const textSize = size === 'sm' ? 'text-base' : 'text-lg'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`inline-flex items-center justify-center ${iconBoxSize} ${
          dark
            ? 'bg-teal-500/15 text-teal-400 ring-1 ring-teal-400/30'
            : 'bg-navy-900 text-teal-400 shadow-sm ring-1 ring-navy-800/10 dark:bg-teal-500/15 dark:text-teal-400 dark:ring-teal-400/30'
        }`}
        aria-hidden="true"
      >
        <Compass className={iconSize} strokeWidth={2.2} />
      </span>
      <span
        className={`font-display font-bold tracking-tight ${textSize} ${
          dark ? 'text-white' : 'text-navy-900 dark:text-white'
        }`}
      >
        SchemeFinder{' '}
        <span className={dark ? 'text-teal-400' : 'text-teal-600 dark:text-teal-400'}>AI</span>
      </span>
    </span>
  )
}
