import { useEffect, useRef, useState } from 'react'
import { Bell, CalendarClock } from 'lucide-react'

export function NotificationMenu({ notifications = [] }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const unreadCount = notifications.length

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
            className="absolute top-2 right-2 h-2 w-2 rounded-full bg-teal-500 ring-2 ring-white dark:ring-navy-900"
            aria-hidden="true"
          />
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-navy-900">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-slate-800">
            <h2 className="font-display text-sm font-bold text-navy-900 dark:text-white">
              Notifications
            </h2>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {unreadCount > 0 ? `${unreadCount} active` : 'All caught up'}
            </span>
          </div>

          <div className="max-h-72 overflow-y-auto p-3">
            {unreadCount === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                <CalendarClock className="mx-auto h-6 w-6 text-slate-400" aria-hidden="true" />
                <p className="mt-2 font-medium text-navy-900 dark:text-slate-200">
                  No new notifications
                </p>
                <p className="mt-1">
                  Verified deadline alerts for your saved schemes will appear here when available.
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {notifications.map((note) => (
                  <li
                    key={note.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-navy-950/70"
                  >
                    <p className="font-semibold text-navy-900 dark:text-white">{note.title}</p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{note.message}</p>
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
