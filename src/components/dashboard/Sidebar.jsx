import { Link } from 'react-router-dom'
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  MessageSquarePlus,
  Settings,
  UserCheck,
  X,
} from 'lucide-react'
import { Logo } from '../Logo'

export const DASHBOARD_NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'find-schemes', label: 'Find Schemes', icon: Compass },
  { id: 'scholarships', label: 'Scholarships', icon: GraduationCap },
  { id: 'saved', label: 'Saved Schemes', icon: Bookmark },
  { id: 'tracker', label: 'Application Tracker', icon: ClipboardCheck },
  { id: 'profile', label: 'Eligibility Profile', icon: UserCheck },
  { id: 'feedback', label: 'Feedback & Support', icon: MessageSquarePlus },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function Sidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onLogout,
  savedCount = 0,
}) {
  const navContent = (isMobile = false) => (
    <div className="flex h-full flex-col justify-between bg-navy-950 text-slate-200">
      <div>
        {/* Brand Header */}
        <div
          className={`flex items-center border-b border-slate-800/80 px-4 py-4 ${
            collapsed && !isMobile ? 'justify-center' : 'justify-between'
          }`}
        >
          <Link
            to="/"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-teal-400"
            aria-label="SchemeFinder AI Home"
          >
            {collapsed && !isMobile ? (
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/15 text-teal-400 ring-1 ring-teal-400/30">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
            ) : (
              <Logo dark size="sm" />
            )}
          </Link>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-navy-800 hover:text-white"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-navy-800 hover:text-white lg:inline-flex"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="mt-4 space-y-1 px-3" aria-label="Dashboard Navigation">
          {DASHBOARD_NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id)
                  if (isMobile) onCloseMobile()
                }}
                aria-current={isActive ? 'page' : undefined}
                title={collapsed && !isMobile ? item.label : undefined}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30'
                    : 'text-slate-300 hover:bg-navy-900 hover:text-white'
                } ${collapsed && !isMobile ? 'justify-center px-2' : ''}`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-teal-400' : 'text-slate-400 group-hover:text-teal-300'
                  }`}
                  aria-hidden="true"
                />
                {(!collapsed || isMobile) && (
                  <span className="flex flex-1 items-center justify-between truncate">
                    <span className="truncate">{item.label}</span>
                    {item.id === 'saved' && savedCount > 0 && (
                      <span className="ml-2 rounded-full bg-navy-800 px-2 py-0.5 text-[11px] font-semibold text-teal-300">
                        {savedCount}
                      </span>
                    )}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="border-t border-slate-800/80 p-3">
        <button
          type="button"
          onClick={onLogout}
          title={collapsed && !isMobile ? 'Logout' : undefined}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-rose-500/15 hover:text-rose-300 ${
            collapsed && !isMobile ? 'justify-center px-2' : ''
          }`}
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          {(!collapsed || isMobile) && <span>Logout</span>}
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-slate-800 lg:block lg:transition-all lg:duration-200 ${
          collapsed ? 'lg:w-20' : 'lg:w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{navContent(false)}</div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw] shadow-2xl">{navContent(true)}</div>
        </div>
      )}
    </>
  )
}
