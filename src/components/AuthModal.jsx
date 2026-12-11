import { useEffect, useState } from 'react'
import { AlertCircle, Info, Loader2, Lock, Mail, ShieldCheck, User, X } from 'lucide-react'
import { isBackendConfigured } from '../services/schemeService'
import { useAuth } from '../context/AuthContext'

export function AuthModal({ open, onClose, onAuthSuccess }) {
  const [mode, setMode] = useState('signup')
  const isSignup = mode === 'signup'
  const { setAuthenticatedUser } = useAuth()

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode)
    setErrors({})
    setStatusMessage(null)
  }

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
        text: 'Authentication backend is not connected yet. Configure VITE_API_BASE_URL to enable real sign-in and account creation.',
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
              }
            : { email: values.email.trim(), password: values.password }
        ),
      })

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}))
        throw new Error(
          errData.message || `Authentication request failed (HTTP ${response.status}).`
        )
      }

      const userData = await response.json().catch(() => ({}))
      setAuthenticatedUser(userData?.user || { email: values.email.trim() })
      onAuthSuccess?.()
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
    'block w-full rounded-xl border bg-slate-50/70 py-2.5 pr-3.5 pl-10 text-sm text-navy-900 focus:bg-white focus:outline-none focus:ring-2 dark:bg-navy-950/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-navy-950'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Prompt Banner Above the Form Card */}
        <div className="mb-3 rounded-xl border border-teal-300/60 bg-navy-900/95 px-5 py-3.5 text-white shadow-lg backdrop-blur-md dark:border-teal-500/40 dark:bg-navy-900">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
              <p className="text-sm font-semibold text-white sm:text-[15px]">
                Sign in or create a free account to view schemes
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close login modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean Form Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-navy-900">
          {/* Segmented Tabs */}
          <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-navy-950">
            <button
              type="button"
              onClick={() => handleModeSwitch('signup')}
              className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                isSignup
                  ? 'bg-white text-navy-900 shadow-xs dark:bg-navy-800 dark:text-white'
                  : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('login')}
              className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                !isSignup
                  ? 'bg-white text-navy-900 shadow-xs dark:bg-navy-800 dark:text-white'
                  : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              Login
            </button>
          </div>

          <div className="p-6 sm:p-7">
            <div className="text-center">
              <h2
                id="auth-modal-title"
                className="font-display text-xl font-bold text-navy-900 dark:text-white"
              >
                {isSignup ? 'Get Started Free' : 'Welcome Back'}
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {isSignup
                  ? 'Enter your details below to create your account.'
                  : 'Sign in with your email and password to continue.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {isSignup && (
                <div>
                  <label
                    htmlFor="modal-auth-name"
                    className="block text-sm font-semibold text-navy-900 dark:text-slate-100"
                  >
                    Full Name
                  </label>
                  <div className="relative mt-1.5">
                    <User
                      className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="modal-auth-name"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'modal-name-error' : undefined}
                      className={`${inputBase} ${
                        errors.fullName
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-500 dark:focus:ring-rose-500/20'
                          : 'border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400'
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p
                      id="modal-name-error"
                      role="alert"
                      className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="modal-auth-email"
                  className="block text-sm font-semibold text-navy-900 dark:text-slate-100"
                >
                  Email Address
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="modal-auth-email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'modal-email-error' : undefined}
                    className={`${inputBase} ${
                      errors.email
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-500 dark:focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p
                    id="modal-email-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-auth-password"
                  className="block text-sm font-semibold text-navy-900 dark:text-slate-100"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="modal-auth-password"
                    type="password"
                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                    value={values.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    placeholder="Minimum 8 characters"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? 'modal-password-error' : undefined}
                    className={`${inputBase} ${
                      errors.password
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-500 dark:focus:ring-rose-500/20'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400'
                    }`}
                  />
                </div>
                {errors.password && (
                  <p
                    id="modal-password-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role={statusMessage.type === 'error' ? 'alert' : 'status'}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed ${
                    statusMessage.type === 'error'
                      ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200'
                      : 'border-navy-100 bg-navy-50 text-slate-700 dark:border-slate-700 dark:bg-navy-950/80 dark:text-slate-300'
                  }`}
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:from-navy-800 hover:to-teal-600 disabled:cursor-not-allowed disabled:opacity-70 dark:from-teal-500 dark:to-teal-400 dark:text-navy-950 dark:hover:from-teal-400 dark:hover:to-teal-300"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{isSignup ? 'Creating account...' : 'Signing in...'}</span>
                  </>
                ) : (
                  <span>{isSignup ? 'Create Account & Find Schemes' : 'Login & Find Schemes'}</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
