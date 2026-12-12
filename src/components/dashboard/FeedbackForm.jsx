import { useState } from 'react'
import { AlertCircle, CheckCircle2, Info, Loader2, MessageSquarePlus, Sparkles, Star } from 'lucide-react'
import { submitUserFeedback } from '../../services/dashboardService'

const FEEDBACK_CATEGORIES = [
  'General Feedback',
  'Scheme Data Correction',
  'Feature Request',
  'Bug / Technical Issue',
]

export function FeedbackForm() {
  const [category, setCategory] = useState('General Feedback')
  const [message, setMessage] = useState('')
  const [rating, setRating] = useState(0)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)

  const handleAutofill = () => {
    setCategory('Feature Request')
    setRating(5)
    setMessage(
      'Adding state-level scholarship cycle reminders would make planning applications even easier.'
    )
    setError('')
    setResult(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!message.trim() || message.trim().length < 10) {
      setError('Please enter at least 10 characters describing your feedback or issue.')
      return
    }
    setError('')
    setSubmitting(true)
    setResult(null)

    try {
      const response = await submitUserFeedback({
        category,
        message: message.trim(),
        rating: rating || undefined,
      })
      if (response.submitted) {
        setResult({ type: 'success', text: response.message })
        setMessage('')
        setRating(0)
      } else {
        setResult({ type: 'disconnected', text: response.message })
      }
    } catch (err) {
      setResult({
        type: 'error',
        text: err.message || 'Could not submit feedback right now.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      className="mx-auto max-w-2xl rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-navy-900"
      aria-labelledby="feedback-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
        <div className="flex items-start gap-3">
          <span
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-400 dark:bg-teal-500/15 dark:text-teal-300"
            aria-hidden="true"
          >
            <MessageSquarePlus className="h-5 w-5" />
          </span>
          <div>
            <h2
              id="feedback-heading"
              className="font-display text-lg font-bold text-navy-900 dark:text-white"
            >
              Feedback &amp; Support
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Report an outdated scheme link, request improvements, or share product feedback.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAutofill}
          className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Autofill Sample</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="feedback-category"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
          >
            Feedback Category
          </label>
          <select
            id="feedback-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
          >
            {FEEDBACK_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            Optional Experience Rating
          </span>
          <div className="mt-2 flex items-center gap-1.5" role="group" aria-label="Rating out of 5">
            {[1, 2, 3, 4, 5].map((value) => {
              const active = value <= rating
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value === rating ? 0 : value)}
                  aria-label={`${value} star${value > 1 ? 's' : ''}`}
                  aria-pressed={active}
                  className={`rounded-lg border p-2 transition-colors ${
                    active
                      ? 'border-amber-300 bg-amber-50 text-amber-500 dark:border-amber-500/40 dark:bg-amber-500/15'
                      : 'border-slate-200 bg-white text-slate-300 hover:text-amber-400 dark:border-slate-700 dark:bg-navy-950'
                  }`}
                >
                  <Star className={`h-4 w-4 ${active ? 'fill-current' : ''}`} />
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="feedback-message"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
          >
            Message *
          </label>
          <textarea
            id="feedback-message"
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value)
              if (error) setError('')
            }}
            placeholder="Share details, scheme names, or issues you encountered..."
            aria-invalid={Boolean(error)}
            className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
          />
          {error && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}
        </div>

        {result && (
          <div
            role={result.type === 'error' ? 'alert' : 'status'}
            className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
              result.type === 'success'
                ? 'border-teal-200 bg-teal-50 text-teal-900 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-200'
                : result.type === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200'
                  : 'border-navy-100 bg-navy-50 text-slate-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-300'
            }`}
          >
            {result.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
            ) : result.type === 'error' ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
            )}
            <span>{result.text}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-70 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>Submit Feedback</span>
        </button>
      </form>
    </section>
  )
}
