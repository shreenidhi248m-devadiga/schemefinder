import { useEffect, useRef, useState } from 'react'
import { Bell, CalendarClock, CheckCheck, ExternalLink, GraduationCap, X } from 'lucide-react'

function formatRelativeTime(iso) {
  if (!iso) return ''
  const ts = Date.parse(iso)
  if (Number.isNaN(ts)) return ''
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000))
  if (diffSec < 60) return 'Just now'
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`
  return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export function NotificationMenu({
  notifications = [],
  onSelectNotification,
  onMarkAllRead,
  onDismissNotification,
}) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const unreadCount = notifications.filter((n) => !n.read).length

  useEffect(() => {
    if (!open) return
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleEscape)
    return () => {
      window.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={
          unreadCount > 0
            ? `Notifications (${unreadCount} unread)`
            : 'Notifications (no unread alerts)'
        }
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-navy-900 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-navy-800 dark:hover:text-white"
      >
        <Bell className="h-4 w-4" aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            className="absolute -top-1 -right-1 inline-flex min-w-4.5 items-center justify-center rounded-full bg-teal-500 px-1 py-0.5 text-[10px] leading-none font-bold text-navy-950 ring-2 ring-white dark:ring-navy-950"
            aria-hidden="true"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-96 dark:border-slate-700 dark:bg-navy-900">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-sm font-bold text-navy-900 dark:text-white">
                Notifications
              </h2>
              {unreadCount > 0 && (
                <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-700 dark:bg-teal-500/15 dark:text-teal-300">
                  {unreadCount} new
                </span>
              )}
            </div>

            {unreadCount > 0 && onMarkAllRead ? (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-teal-700 transition-colors hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-teal-500/10"
              >
                <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mark all read</span>
              </button>
            ) : (
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {notifications.length > 0 ? 'All read' : 'All caught up'}
              </span>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto p-3">
            {notifications.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                <CalendarClock className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
                <p className="mt-2 font-medium text-navy-900 dark:text-slate-200">
                  No new notifications
                </p>
                <p className="mt-1 px-3">
                  When a new scholarship matches your state and education level, you will be notified here.
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {notifications.map((note) => (
                  <li
                    key={note.id}
                    className={`group relative rounded-xl border p-3 text-xs transition-colors ${
                      !note.read
                        ? 'border-teal-300/80 bg-teal-50/60 dark:border-teal-500/35 dark:bg-teal-500/10'
                        : 'border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-navy-950/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-start gap-2.5">
                        <span
                          className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                            !note.read
                              ? 'bg-navy-900 text-teal-400 dark:bg-teal-500 dark:text-navy-950'
                              : 'bg-slate-200/80 text-slate-600 dark:bg-navy-800 dark:text-slate-300'
                          }`}
                          aria-hidden="true"
                        >
                          <GraduationCap className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            {!note.read && (
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500"
                                aria-label="Unread"
                              />
                            )}
                            <p className="truncate font-bold text-navy-900 dark:text-white">
                              {note.title}
                            </p>
                            {note.createdAt && (
                              <span className="shrink-0 text-[10px] font-medium text-slate-400">
                                · {formatRelativeTime(note.createdAt)}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-200">
                            {note.message}
                          </p>
                          {note.matchReason && (
                            <p className="mt-1.5 inline-block rounded-md bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-teal-800 ring-1 ring-teal-200/70 dark:bg-navy-900 dark:text-teal-300 dark:ring-teal-500/30">
                              {note.matchReason}
                            </p>
                          )}
                          {note.schemeId && onSelectNotification && (
                            <div className="mt-2">
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectNotification(note)
                                  setOpen(false)
                                }}
                                className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:text-teal-800 hover:underline dark:text-teal-300 dark:hover:text-teal-200"
                              >
                                <span>View scholarship details</span>
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {onDismissNotification && (
                        <button
                          type="button"
                          onClick={() => onDismissNotification(note.id)}
                          aria-label={`Dismiss notification ${note.schemeName || note.title}`}
                          className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-navy-800 dark:hover:text-slate-200"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
