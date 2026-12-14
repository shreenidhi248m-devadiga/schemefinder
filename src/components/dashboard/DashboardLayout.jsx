import { useState } from 'react'
import { Sidebar } from './Sidebar'
import { TopNavbar } from './TopNavbar'

export function DashboardLayout({
  user,
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  notifications,
  onSelectNotification,
  onMarkAllRead,
  onDismissNotification,
  savedCount,
  onLogout,
  children,
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-navy-950 dark:text-slate-100">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onLogout={onLogout}
        savedCount={savedCount}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavbar
          user={user}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          notifications={notifications}
          onSelectNotification={onSelectNotification}
          onMarkAllRead={onMarkAllRead}
          onDismissNotification={onDismissNotification}
          onOpenMobileSidebar={() => setMobileOpen(true)}
          onSelectTab={onSelectTab}
          onLogout={onLogout}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
