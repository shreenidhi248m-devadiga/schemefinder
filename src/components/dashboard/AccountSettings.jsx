import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BellRing,
  CheckCircle2,
  ExternalLink,
  LogOut,
  Moon,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  User,
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export function AccountSettings({
  user,
  completionPercent = 0,
  savedCount = 0,
  trackedCount = 0,
  alertPreferences = { notifyOnNewScholarship: true },
  onToggleAlertPreference,
  onEditProfile,
  onLogout,
}) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const [savingAlerts, setSavingAlerts] = useState(false)
  const [browserPermission, setBrowserPermission] = useState(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? window.Notification.permission
      : 'unsupported'
  )

  const handleToggleInAppAlerts = async () => {
    if (!onToggleAlertPreference || savingAlerts) return
    setSavingAlerts(true)
    try {
      await onToggleAlertPreference({
        notifyOnNewScholarship: !alertPreferences.notifyOnNewScholarship,
      })
    } finally {
      setSavingAlerts(false)
    }
  }

  const handleEnableBrowserAlerts = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return
    const result = await window.Notification.requestPermission()
    setBrowserPermission(result)
  }

  const rawName = user?.name?.trim() || ''
  const isPlaceholder = ['demo citizen', 'demo preview', 'demo user'].includes(
    rawName.toLowerCase()
  )
  const displayName = isPlaceholder ? '' : rawName

  return (
    <div className="mx-auto max-w-5xl">
      <section
        className="overflow-hidden rounded-2xl border border-teal-300/70 bg-gradient-to-br from-[#E1ECF8] via-[#EEF4FB] to-[#D8F3ED] p-4 shadow-xl shadow-navy-900/10 ring-1 ring-navy-900/5 sm:p-6 dark:border-teal-500/25 dark:from-navy-900 dark:via-[#0D2342] dark:to-[#0B2E3C] dark:shadow-black/30 dark:ring-white/10"
        aria-labelledby="settings-heading"
      >
        {/* Navy-to-Teal Header Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-teal-700 px-5 py-4 text-white shadow-lg shadow-navy-900/15 sm:flex-row sm:items-center sm:px-6 dark:from-navy-800 dark:via-navy-800 dark:to-teal-800">
          <div className="flex items-center gap-3.5">
            <span
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20"
              aria-hidden="true"
            >
              <Settings className="h-5 w-5 text-teal-300" />
            </span>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-200">
                Preferences &amp; Security
              </span>
              <h2
                id="settings-heading"
                className="mt-0.5 font-display text-xl font-bold tracking-tight text-white"
              >
                Account Settings
              </h2>
              <p className="mt-0.5 text-xs text-slate-200">
                Manage your display theme, session security, and account details.
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-teal-100">
            <CheckCircle2 className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
            <span>Active Session</span>
          </span>
        </div>

        {/* 2-Column Content */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Main Settings */}
          <div className="space-y-5 lg:col-span-8">
            {/* Account Details */}
            <div className="rounded-2xl border border-white/80 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-navy-950/90">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <User className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-navy-900 dark:text-white">
                    Account Overview
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onEditProfile}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-teal-400 hover:bg-teal-50/50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:hover:border-teal-500/50"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  <span>Edit Eligibility Profile</span>
                </button>
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-navy-900/70">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Account Name
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-navy-900 dark:text-white">
                    {displayName || 'Registered Account'}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-navy-900/70">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email Address
                  </dt>
                  <dd className="mt-1 truncate text-sm font-semibold text-navy-900 dark:text-white">
                    {user?.email || 'Not available'}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Appearance Selector */}
            <div className="rounded-2xl border border-white/80 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-navy-950/90">
              <h3 className="font-display text-base font-bold text-navy-900 dark:text-white">
                Color Appearance
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Choose the interface theme that feels most comfortable for reading.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    if (isDark) toggleTheme()
                  }}
                  aria-pressed={!isDark}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                    !isDark
                      ? 'border-teal-500 bg-teal-50/80 ring-1 ring-teal-500/30 dark:border-teal-400'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-700 dark:bg-navy-900 dark:hover:border-slate-600'
                  }`}
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-amber-500 shadow-xs ring-1 ring-slate-200 dark:bg-navy-950 dark:ring-slate-700">
                    <Sun className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy-900 dark:text-white">Light Mode</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Bright crisp daylight contrast
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!isDark) toggleTheme()
                  }}
                  aria-pressed={isDark}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                    isDark
                      ? 'border-teal-400 bg-teal-500/15 ring-1 ring-teal-400/30'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-700 dark:bg-navy-900'
                  }`}
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-300 shadow-xs ring-1 ring-navy-700">
                    <Moon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy-900 dark:text-white">Dark Mode</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Deep navy low-glare surface
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Scholarship Alert Preferences */}
            <div className="rounded-2xl border border-white/80 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-navy-950/90">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:ring-teal-500/30">
                  <BellRing className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-base font-bold text-navy-900 dark:text-white">
                    Scholarship Alert Preferences
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Get notified automatically when a new scholarship matches your saved state and
                    education level.
                  </p>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-navy-900/70">
                      <div>
                        <p className="text-sm font-semibold text-navy-900 dark:text-white">
                          In-App Profile Match Alerts
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Show new matching scholarships in your notification bell
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={alertPreferences.notifyOnNewScholarship}
                        disabled={savingAlerts}
                        onClick={handleToggleInAppAlerts}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-teal-500 disabled:opacity-60 ${
                          alertPreferences.notifyOnNewScholarship
                            ? 'bg-teal-600 dark:bg-teal-500'
                            : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      >
                        <span className="sr-only">Toggle profile match alerts</span>
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            alertPreferences.notifyOnNewScholarship
                              ? 'translate-x-6'
                              : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    {browserPermission !== 'unsupported' && (
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-navy-900/70">
                        <div>
                          <p className="text-sm font-semibold text-navy-900 dark:text-white">
                            Browser Desktop Alerts
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {browserPermission === 'granted'
                              ? 'Enabled — desktop alerts will appear when a matching scholarship arrives.'
                              : browserPermission === 'denied'
                                ? 'Blocked in browser site settings.'
                                : 'Optional popup notifications while this dashboard is open.'}
                          </p>
                        </div>
                        {browserPermission !== 'granted' && browserPermission !== 'denied' && (
                          <button
                            type="button"
                            onClick={handleEnableBrowserAlerts}
                            className="rounded-xl border border-teal-300 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 dark:border-teal-500/40 dark:bg-teal-500/15 dark:text-teal-300"
                          >
                            Enable Browser Alerts
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Security & Sign Out */}
            <div className="rounded-2xl border border-white/80 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-navy-950/90">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:ring-teal-500/30">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy-900 dark:text-white">
                      Session &amp; Security
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Your session uses an HttpOnly cookie. Passwords and secrets are never stored
                      in your profile or browser client state.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 transition-colors hover:border-rose-300 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/70"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <aside className="space-y-4 lg:col-span-4" aria-label="Account summary and policies">
            <div className="rounded-2xl border border-white/80 bg-white/90 p-5 shadow-xs dark:border-slate-800 dark:bg-navy-950/80">
              <h3 className="font-display text-sm font-bold text-navy-900 dark:text-white">
                Workspace Summary
              </h3>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
                  <dt className="text-slate-600 dark:text-slate-400">Profile Completion</dt>
                  <dd className="font-bold text-teal-700 dark:text-teal-400">
                    {completionPercent}%
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
                  <dt className="text-slate-600 dark:text-slate-400">Saved Schemes</dt>
                  <dd className="font-bold text-navy-900 dark:text-white">{savedCount}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-600 dark:text-slate-400">Tracked Applications</dt>
                  <dd className="font-bold text-navy-900 dark:text-white">{trackedCount}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-white/80 bg-white/90 p-5 shadow-xs dark:border-slate-800 dark:bg-navy-950/80">
              <h3 className="font-display text-sm font-bold text-navy-900 dark:text-white">
                Legal &amp; Trust
              </h3>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link
                    to="/privacy"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-400"
                  >
                    <span>Privacy Policy</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-400"
                  >
                    <span>Terms of Use</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/disclaimer"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-400"
                  >
                    <span>Platform Disclaimer</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
