import { useEffect, useRef, useState } from 'react'
import { ChevronDown, LogOut, Menu, Moon, Search, Settings, Sun, User } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { NotificationMenu } from './NotificationMenu'

export function TopNavbar({
  user,
  searchQuery,
  onSearchChange,
  notifications,
  onSelectNotification,
  onMarkAllRead,
  onDismissNotification,
  onOpenMobileSidebar,
  onSelectTab,
  onLogout,
}) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    if (!profileOpen) return
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    const handleEscape = (e) => {
      if (e.key === 'Escape') setProfileOpen(false)
    }
    window.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleEscape)
    return () => {
      window.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [profileOpen])

  const rawName = user?.name?.trim() || ''
  const isPlaceholderName = ['demo citizen', 'demo preview', 'demo user'].includes(
    rawName.toLowerCase()
  )
  const displayName = isPlaceholderName ? '' : rawName
  const greeting = displayName ? `Welcome back, ${displayName}!` : 'Welcome back!'
  const initials = displayName
    ? displayName
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('')
    : null

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 shadow-2xs backdrop-blur-md dark:border-slate-800 dark:bg-navy-950/95">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Mobile Toggle + Greeting */}
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 lg:hidden dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200"
            aria-label="Open sidebar navigation"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="border-l-2 border-teal-500 pl-3.5">
            <h1 className="font-display text-lg font-bold tracking-tight text-navy-900 sm:text-xl dark:text-white">
              {greeting}
            </h1>
            <p className="hidden text-xs font-medium text-slate-500 sm:block dark:text-slate-400">
              Manage your eligibility profile, saved schemes, and application progress.
            </p>
          </div>
        </div>

        {/* Center/Right: Search + Controls */}
        <div className="flex flex-1 items-center justify-end gap-2.5 sm:max-w-lg">
          <div className="relative flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search schemes..."
              aria-label="Search schemes and scholarships"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-2 pr-3.5 pl-9 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:focus:border-teal-400 dark:focus:bg-navy-950"
            />
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200 dark:hover:bg-navy-800"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-navy-700" aria-hidden="true" />
            )}
          </button>

          <NotificationMenu
            notifications={notifications}
            onSelectNotification={onSelectNotification}
            onMarkAllRead={onMarkAllRead}
            onDismissNotification={onDismissNotification}
          />

          {/* Profile Menu */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-medium text-navy-900 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:hover:bg-navy-800"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-navy-900 text-xs font-bold text-teal-400 dark:bg-teal-500/20 dark:text-teal-300">
                {initials || <User className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
              <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 sm:block" aria-hidden="true" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 z-40 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-navy-900">
                <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                  <p className="truncate text-sm font-bold text-navy-900 dark:text-white">
                    {displayName || 'Your Account'}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {user?.email || ''}
                  </p>
                </div>
                <div className="p-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false)
                      onSelectTab('settings')
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-navy-800"
                  >
                    <Settings className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    <span>Account Settings</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false)
                      onLogout()
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
