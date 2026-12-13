import { useState } from 'react'
import {
  AlertCircle,
  Bug,
  CheckCircle2,
  FileWarning,
  Info,
  Lightbulb,
  Loader2,
  MessageSquareHeart,
  MessageSquarePlus,
  Send,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { submitUserFeedback } from '../../services/dashboardService'

const FEEDBACK_CATEGORIES = [
  { label: 'General Feedback', icon: MessageSquareHeart },
  { label: 'Scheme Data Correction', icon: FileWarning },
  { label: 'Feature Request', icon: Lightbulb },
  { label: 'Bug / Technical Issue', icon: Bug },
]

const RATING_LABELS = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent']

export function FeedbackForm() {
  const [category, setCategory] = useState('General Feedback')
  const [message, setMessage] = useState('')
  const [rating, setRating] = useState(0)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)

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
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Shaded Outer Card */}
      <section
        className="overflow-hidden rounded-2xl border border-teal-300/70 bg-gradient-to-br from-[#E1ECF8] via-[#EEF4FB] to-[#D8F3ED] p-4 shadow-xl shadow-navy-900/10 ring-1 ring-navy-900/5 sm:p-6 dark:border-teal-500/25 dark:from-navy-900 dark:via-[#0D2342] dark:to-[#0B2E3C] dark:shadow-black/30 dark:ring-white/10"
        aria-labelledby="feedback-heading"
      >
        {/* Navy-to-Teal Header Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-teal-700 px-5 py-4 text-white shadow-lg shadow-navy-900/15 sm:flex-row sm:items-center sm:px-6 dark:from-navy-800 dark:via-navy-800 dark:to-teal-800">
          <div className="flex items-center gap-3.5">
            <span
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20"
              aria-hidden="true"
            >
              <MessageSquarePlus className="h-5 w-5 text-teal-300" />
            </span>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-200">
                Support Center
              </span>
              <h2
                id="feedback-heading"
                className="mt-0.5 font-display text-xl font-bold tracking-tight text-white"
              >
                Help &amp; Feedback
              </h2>
              <p className="mt-0.5 text-xs text-slate-200">
                Report a broken link, suggest a scheme source, or share product feedback.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Body */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main Form Card */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 rounded-2xl border border-white/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-8 dark:border-slate-800 dark:bg-navy-950/90"
          >
            {/* Topic Pill Grid */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200">
                Select Topic
              </span>
              <div
                className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                role="radiogroup"
                aria-label="Feedback Topic"
              >
                {FEEDBACK_CATEGORIES.map(({ label, icon: Icon }) => {
                  const selected = category === label
                  return (
                    <button
                      key={label}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setCategory(label)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                        selected
                          ? 'border-teal-500 bg-teal-50/90 text-teal-900 shadow-2xs ring-1 ring-teal-500/30 dark:border-teal-400 dark:bg-teal-500/15 dark:text-teal-200'
                          : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          selected
                            ? 'text-teal-700 dark:text-teal-300'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Rating */}
            <div>
              <div className="flex items-center justify-between">
                <span className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200">
                  Experience Rating (optional)
                </span>
                {rating > 0 && (
                  <span className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                    {RATING_LABELS[rating]}
                  </span>
                )}
              </div>
              <div
                className="mt-2 flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Rating out of 5"
              >
                {[1, 2, 3, 4, 5].map((value) => {
                  const active = value <= rating
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value === rating ? 0 : value)}
                      aria-label={`${value} star${value > 1 ? 's' : ''}`}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                        active
                          ? 'border-amber-300 bg-amber-50 text-amber-600 shadow-2xs dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300'
                          : 'border-slate-200 bg-slate-50/70 text-slate-400 hover:border-amber-200 hover:text-amber-500 dark:border-slate-700 dark:bg-navy-900'
                      }`}
                    >
                      <Star className={`h-4 w-4 ${active ? 'fill-current' : ''}`} />
                      <span>{value}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Message */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="feedback-message"
                  className="block text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200"
                >
                  Message *
                </label>
                <span className="text-[11px] font-medium text-slate-400">
                  {message.trim().length} characters
                </span>
              </div>
              <textarea
                id="feedback-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Tell us what happened, include a scheme name if reporting a correction, or share what we can improve..."
                aria-invalid={Boolean(error)}
                className="mt-2 block w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-3 text-sm text-navy-900 shadow-2xs focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:focus:border-teal-400 dark:focus:bg-navy-950"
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
                      : 'border-navy-100 bg-navy-50 text-slate-700 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300'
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

            <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 via-navy-800 to-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-navy-900/15 transition-all hover:-translate-y-0.5 hover:from-navy-800 hover:to-teal-600 disabled:opacity-70 sm:w-auto dark:from-teal-500 dark:to-teal-400 dark:text-navy-950 dark:hover:from-teal-400 dark:hover:to-teal-300"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4 text-teal-300 dark:text-navy-950" aria-hidden="true" />
                )}
                <span>Submit Feedback</span>
              </button>
            </div>
          </form>

          {/* Right Helpful Info Column */}
          <aside className="space-y-4 lg:col-span-4" aria-label="Support guidelines">
            <div className="rounded-2xl border border-white/80 bg-white/90 p-5 shadow-xs dark:border-slate-800 dark:bg-navy-950/80">
              <div className="flex items-center gap-2 text-sm font-bold text-navy-900 dark:text-white">
                <FileWarning className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                <h3>Reporting Scheme Updates</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                If you spotted a changed deadline or updated eligibility rule, include the scheme
                name and official government portal URL so it can be verified.
              </p>
            </div>

            <div className="rounded-2xl border border-white/80 bg-white/90 p-5 shadow-xs dark:border-slate-800 dark:bg-navy-950/80">
              <div className="flex items-center gap-2 text-sm font-bold text-navy-900 dark:text-white">
                <ShieldCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                <h3>Privacy &amp; Safety</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Please do not include Aadhaar numbers, bank account details, or passwords in your
                support message.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
