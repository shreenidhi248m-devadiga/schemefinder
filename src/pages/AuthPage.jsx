import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Info,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react'
import { isBackendConfigured } from '../services/schemeService'
import { useAuth } from '../context/AuthContext'
import { EDUCATION_LEVELS, SCHEME_CATEGORIES } from '../data/options'
import { SignupProfileFields } from '../components/SignupProfileFields'

export function AuthPage({ mode = 'login' }) {
  const isSignup = mode === 'signup'
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const redirectTarget = searchParams.get('redirect')
  const { pendingSearch, setAuthenticatedUser, enterPreviewMode } = useAuth()

  const handleAutofillPreview = () => {
    setValues({
      fullName: 'Demo Preview',
      email: 'preview@schemefinder.local',
      password: 'PreviewOnly123!',
      state: 'Maharashtra',
      educationLevel: 'undergraduate',
    })
    setErrors({})
    setStatusMessage(null)
    enterPreviewMode({
      name: 'Demo Preview',
      email: 'preview@schemefinder.local',
    })
    navigate(redirectTarget === 'eligibility' ? '/dashboard/find-schemes' : '/dashboard')
  }

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [mode])

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    password: '',
    state: '',
    educationLevel: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState(null)

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const validate = () => {
    const next = {}
    if (isSignup && !values.fullName.trim()) {
      next.fullName = 'Please enter your full name.'
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = 'Please enter a valid email address.'
    }
    if (!values.password || values.password.length < 8) {
      next.password = 'Password must be at least 8 characters long.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    if (!isBackendConfigured()) {
      setStatusMessage({
        type: 'info',
        text: 'Authentication backend is not connected in this starter environment yet. Connect your authentication endpoint (VITE_API_BASE_URL) to enable account sign-in and sign-up.',
      })
      return
    }

    setSubmitting(true)
    setStatusMessage(null)

    try {
      const apiBase = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '')
      const endpoint = isSignup ? '/api/auth/signup' : '/api/auth/login'
      const response = await fetch(`${apiBase}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          isSignup
            ? {
                fullName: values.fullName.trim(),
                email: values.email.trim(),
                password: values.password,
                ...(values.state ? { state: values.state } : {}),
                ...(values.educationLevel ? { educationLevel: values.educationLevel } : {}),
              }
            : { email: values.email.trim(), password: values.password }
        ),
      })

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}))
        throw new Error(errData.message || `Authentication request failed (HTTP ${response.status}).`)
      }

      const userData = await response.json().catch(() => ({}))
      setAuthenticatedUser(userData?.user || { email: values.email.trim() })

      if (redirectTarget === 'eligibility') {
        navigate('/dashboard/find-schemes')
      } else {
        navigate('/dashboard')
      }
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err.message || 'Unable to complete authentication. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const inputBase =
    'block w-full rounded-xl border bg-slate-50/60 py-2.5 pr-3.5 pl-10 text-sm text-navy-900 focus:bg-white focus:outline-none focus:ring-2 dark:bg-navy-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-navy-950'

  return (
    <main className="min-h-[calc(100vh-14rem)] bg-slate-50/80 py-2 sm:py-4 dark:bg-navy-950">
      <div className="w-full px-4 sm:px-6">
        <Link
          to="/"
          className="group inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/90 py-1.5 pr-4 pl-1.5 text-sm font-semibold text-navy-800 shadow-sm transition-all hover:border-teal-300 hover:bg-teal-50 hover:text-navy-900 hover:shadow-md dark:border-slate-700 dark:bg-navy-900/80 dark:text-slate-200 dark:hover:border-teal-500/50 dark:hover:bg-navy-800 dark:hover:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-50 text-navy-700 transition-colors group-hover:bg-teal-600 group-hover:text-white dark:bg-navy-800 dark:text-teal-300 dark:group-hover:bg-teal-500 dark:group-hover:text-navy-950">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>Back to Home</span>
        </Link>
      </div>

      <div className={`mx-auto px-4 sm:px-6 ${isSignup ? 'max-w-3xl' : 'max-w-lg'}`}>
        {redirectTarget === 'eligibility' && (
          <div className="mt-5 rounded-xl border border-teal-200 bg-teal-50/80 p-3.5 text-xs text-teal-900 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-200">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold">
                  {isSignup
                    ? 'Create an account to view your eligible schemes.'
                    : 'Please login or create an account first to find your eligible schemes.'}
                </p>
                {pendingSearch && (
                  <p className="text-[11px] text-teal-800/90 dark:text-teal-300/90">
                    Saved selection: <span className="font-medium">{pendingSearch.state}</span> ·{' '}
                    <span className="font-medium">
                      {EDUCATION_LEVELS.find((l) => l.value === pendingSearch.educationLevel)?.label ||
                        pendingSearch.educationLevel}
                    </span>{' '}
                    ·{' '}
                    <span className="font-medium">
                      {SCHEME_CATEGORIES.find((c) => c.value === pendingSearch.category)?.label ||
                        pendingSearch.category}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="mt-1 rounded-2xl border border-teal-300/70 bg-gradient-to-br from-[#E1ECF8] via-[#EEF4FB] to-[#D8F3ED] p-4 shadow-xl shadow-navy-900/10 ring-1 ring-navy-900/5 sm:p-6 dark:border-teal-500/25 dark:from-navy-900 dark:via-[#0D2342] dark:to-[#0B2E3C] dark:shadow-black/30 dark:ring-white/10">
          <div className="relative mb-4 flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-teal-700 px-4 py-3.5 text-left text-white shadow-lg shadow-navy-900/15 dark:from-navy-800 dark:via-navy-800 dark:to-teal-800">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
              <ShieldCheck className="h-5 w-5 text-teal-300" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-200">
                {isSignup ? 'Your next step starts here' : 'Good to see you again'}
              </p>
              <h1 className="mt-0.5 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                {isSignup ? "Let's find your next opportunity." : 'Welcome back!'}
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                {isSignup
                  ? 'Create your account to discover scholarships and schemes that match your goals.'
                  : 'Pick up where you left off and discover support for your goals.'}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className={`mt-4 ${isSignup ? 'grid gap-3 sm:grid-cols-2' : 'space-y-4'}`}
          >
            {isSignup && (
              <div className="sm:col-span-2">
                <label
                  htmlFor="auth-name"
                  className="block text-sm font-semibold text-navy-900 dark:text-slate-100"
                >
                  Full Name
                </label>
                <div className="relative mt-1.5">
                  <User
                    className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-name"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'auth-name-error' : undefined}
                    className={`${inputBase} ${
                      errors.fullName
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-500 dark:focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400'
                    } ${isSignup ? 'sm:col-span-2' : ''}`}
                  />
                </div>
                {errors.fullName && (
                  <p id="auth-name-error" role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {errors.fullName}
                  </p>
                )}
              </div>
            )}

            <div className={isSignup ? 'sm:col-span-2' : ''}>
              <label
                htmlFor="auth-email"
                className="block text-sm font-semibold text-navy-900 dark:text-slate-100"
              >
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'auth-email-error' : undefined}
                  className={`${inputBase} ${
                    errors.email
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-500 dark:focus:ring-rose-500/20'
                      : 'border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400'
                  }`}
                />
              </div>
              {errors.email && (
                <p id="auth-email-error" role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div className={isSignup ? 'sm:col-span-2' : ''}>
              <label
                htmlFor="auth-password"
                className="block text-sm font-semibold text-navy-900 dark:text-slate-100"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="auth-password"
                  type="password"
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  value={values.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  placeholder="Minimum 8 characters"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'auth-password-error' : undefined}
                  className={`${inputBase} ${
                    errors.password
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-500 dark:focus:ring-rose-500/20'
                      : 'border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400'
                  }`}
                />
              </div>
              {errors.password && (
                <p id="auth-password-error" role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.password}
                </p>
              )}
            </div>

            {isSignup && (
              <SignupProfileFields
                idPrefix="auth"
                values={values}
                errors={errors}
                onChange={handleChange}
              />
            )}

            {statusMessage && (
              <div
                role={statusMessage.type === 'error' ? 'alert' : 'status'}
                className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                  statusMessage.type === 'error'
                    ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200'
                    : 'border-navy-100 bg-navy-50 text-slate-700 dark:border-slate-700 dark:bg-navy-950/80 dark:text-slate-300'
                } ${isSignup ? 'sm:col-span-2' : ''}`}
              >
                {statusMessage.type === 'error' ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                ) : (
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400 ${isSignup ? 'mt-4 sm:col-span-2 sm:mx-auto sm:max-w-sm' : ''}`}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{isSignup ? 'Creating account...' : 'Signing in...'}</span>
                </>
              ) : (
                <span>{isSignup ? 'Get Started Free' : 'Login'}</span>
              )}
            </button>
          </form>

          {/* Local Preview / Autofill Project Option */}
          <div className="mt-4 rounded-xl border border-teal-200/80 bg-teal-50/60 p-3.5 text-center dark:border-teal-500/30 dark:bg-teal-500/10">
            <button
              type="button"
              onClick={handleAutofillPreview}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-teal-800 shadow-2xs ring-1 ring-teal-200 transition-colors hover:bg-teal-50 dark:bg-navy-900 dark:text-teal-300 dark:ring-teal-500/40 dark:hover:bg-navy-800"
            >
              <Sparkles className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <span>Autofill &amp; Preview Dashboard (Local Demo Mode)</span>
            </button>
            <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
              For UI inspection without a backend — does not create a real authenticated session.
            </p>
          </div>

          <div className="mt-3 flex flex-col items-center justify-center gap-3 border-t border-navy-100/80 pt-3 text-sm sm:flex-row dark:border-slate-700">
            {isSignup ? (
              <>
                <span className="text-slate-600 dark:text-slate-400">Already have an account?</span>
                <Link
                  to={redirectTarget ? `/login?redirect=${redirectTarget}` : '/login'}
                  className="font-semibold text-teal-700 transition-colors hover:text-teal-800 hover:underline dark:text-teal-400 dark:hover:text-teal-300"
                >
                  Login
                </Link>
              </>
            ) : (
              <>
                <span className="text-slate-600 dark:text-slate-400">New to SchemeFinder AI?</span>
                <Link
                  to={redirectTarget ? `/signup?redirect=${redirectTarget}` : '/signup'}
                  className="group inline-flex items-center gap-2 rounded-xl border border-teal-200 bg-white px-4 py-2 font-semibold text-teal-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-400 hover:bg-teal-50 hover:shadow-md dark:border-teal-500/30 dark:bg-navy-800 dark:text-teal-300 dark:hover:bg-navy-700"
                >
                  Get Started Free
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
