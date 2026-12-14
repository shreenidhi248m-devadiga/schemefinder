import { useState } from 'react'
import { Star } from 'lucide-react'

export function SchemeRating({
  schemeId,
  schemeName,
  ratingInfo,
  onRate,
  compact = false,
}) {
  const [hovered, setHovered] = useState(0)
  const [submitting, setSubmitting] = useState(false)

  const average = ratingInfo?.average || 0
  const count = ratingInfo?.count || 0
  const userRating = ratingInfo?.userRating || 0
  const activeDisplay = hovered || userRating || Math.round(average)

  const handleClick = async (value) => {
    if (!onRate || submitting) return
    setSubmitting(true)
    try {
      await onRate(schemeId, value)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 ${
        compact ? 'py-1' : 'rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-navy-950/60'
      }`}
    >
      <div className="flex items-center gap-1" role="group" aria-label={`Rate ${schemeName}`}>
        {[1, 2, 3, 4, 5].map((value) => {
          const filled = value <= activeDisplay
          const isUserChoice = value <= (hovered || userRating)
          return (
            <button
              key={value}
              type="button"
              disabled={submitting}
              onMouseEnter={() => setHovered(value)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => handleClick(value)}
              aria-label={`Rate ${value} out of 5 stars for ${schemeName}`}
              aria-pressed={userRating === value}
              title={`Rate ${value} star${value > 1 ? 's' : ''}`}
              className={`rounded p-0.5 transition-transform hover:scale-110 disabled:opacity-60 ${
                filled
                  ? isUserChoice
                    ? 'text-amber-500 dark:text-amber-400'
                    : 'text-amber-400/90 dark:text-amber-400/80'
                  : 'text-slate-300 hover:text-amber-400 dark:text-slate-600 dark:hover:text-amber-400'
              }`}
            >
              <Star className={`h-4 w-4 ${filled ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          )
        })}
      </div>

      <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
        {count > 0 ? (
          <>
            <strong className="font-bold text-navy-900 dark:text-white">{average.toFixed(1)}</strong>
            <span className="text-slate-500 dark:text-slate-400">
              {' '}
              / 5 ({count} {count === 1 ? 'rating' : 'ratings'})
            </span>
            {userRating > 0 && (
              <span className="ml-1.5 text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                · Your rating: {userRating}★
              </span>
            )}
          </>
        ) : (
          <span className="text-slate-500 dark:text-slate-400">Rate this scheme</span>
        )}
      </span>
    </div>
  )
}
