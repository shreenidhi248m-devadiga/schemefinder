import { useCallback, useEffect, useMemo, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import {
  AlertCircle,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  GraduationCap,
  RefreshCw,
  Settings as SettingsIcon,
  Shield,
  SlidersHorizontal,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import {
  deleteTrackedApplication,
  loadDashboardWorkspace,
  recordRecentlyViewed,
  saveProfile,
  saveTrackedApplication,
  toggleSchemeBookmark,
} from '../services/dashboardService'
import { DashboardLayout } from '../components/dashboard/DashboardLayout'
import { WelcomeBanner } from '../components/dashboard/WelcomeBanner'
import { StatCard } from '../components/dashboard/StatCard'
import { RecommendedSchemeCard } from '../components/dashboard/RecommendedSchemeCard'
import {
  EligibilityProfileCard,
  computeProfileCompletion,
} from '../components/dashboard/EligibilityProfileCard'
import { ApplicationTracker } from '../components/dashboard/ApplicationTracker'
import { DeadlinePanel } from '../components/dashboard/DeadlinePanel'
import { FeedbackForm } from '../components/dashboard/FeedbackForm'
import { LoadingSkeleton } from '../components/dashboard/LoadingSkeleton'
import { EmptyState } from '../components/dashboard/EmptyState'
import { SchemeDetailModal } from '../components/SchemeDetailModal'

const CATEGORY_FILTERS = [
  'All',
  'Education',
  'Scholarship',
  'Agriculture',
  'Women & Child Welfare',
  'Financial Assistance',
]

const VALID_TABS = new Set([
  'overview',
  'find-schemes',
  'scholarships',
  'saved',
  'tracker',
  'profile',
  'feedback',
  'settings',
])

export function DashboardPage() {
  const { tab } = useParams()
  const navigate = useNavigate()
  const activeTab = VALID_TABS.has(tab) ? tab : 'overview'

  const { user, authLoading, isAuthenticated, pendingSearch, clearPendingSearch, logout } =
    useAuth()
  const { theme, toggleTheme } = useTheme()

  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [schemes, setSchemes] = useState([])
  const [profile, setProfile] = useState({
    state: '',
    district: '',
    educationLevel: '',
    courseOrQualification: '',
    incomeRange: '',
    additionalNotes: '',
  })
  const [savedIds, setSavedIds] = useState([])
  const [trackedApps, setTrackedApps] = useState([])
  const [recentlyViewedIds, setRecentlyViewedIds] = useState([])
  const [notifications, setNotifications] = useState([])

  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [selectedScheme, setSelectedScheme] = useState(null)
  const [actionMessage, setActionMessage] = useState('')

  const fetchWorkspace = useCallback(async (signal) => {
    setLoading(true)
    setLoadError('')
    try {
      const data = await loadDashboardWorkspace(signal)
      setSchemes(data.schemes)
      setProfile((prev) => ({
        ...data.profile,
        state: data.profile.state || pendingSearch?.state || prev.state,
        educationLevel:
          data.profile.educationLevel || pendingSearch?.educationLevel || prev.educationLevel,
      }))
      setSavedIds(data.savedIds)
      setTrackedApps(data.trackedApps)
      setRecentlyViewedIds(data.recentlyViewedIds)
      setNotifications(data.notifications)
      if (pendingSearch) {
        clearPendingSearch()
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setLoadError(err.message || 'Unable to load dashboard data.')
      }
    } finally {
      setLoading(false)
    }
  }, [pendingSearch, clearPendingSearch])

  useEffect(() => {
    if (!isAuthenticated) return
    const controller = new AbortController()
    fetchWorkspace(controller.signal)
    return () => controller.abort()
  }, [isAuthenticated, fetchWorkspace])

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 sm:p-10 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl">
          <LoadingSkeleton />
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login?redirect=dashboard" replace />
  }

  const handleSelectTab = (nextTab) => {
    navigate(nextTab === 'overview' ? '/dashboard' : `/dashboard/${nextTab}`)
    setActionMessage('')
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const handleOpenDetails = (scheme) => {
    setSelectedScheme(scheme)
    setRecentlyViewedIds((prev) => recordRecentlyViewed(scheme.id, prev))
  }

  const handleToggleSave = async (schemeId) => {
    try {
      const res = await toggleSchemeBookmark(schemeId, savedIds)
      setSavedIds(res.savedIds)
    } catch (err) {
      setActionMessage(err.message || 'Could not update saved schemes.')
    }
  }

  const handleSaveProfile = async (nextProfile) => {
    const res = await saveProfile(nextProfile)
    setProfile(res.profile)
    return res
  }

  const handleUpsertTracked = async (entry) => {
    try {
      const res = await saveTrackedApplication(entry, trackedApps)
      setTrackedApps(res.trackedApps)
    } catch (err) {
      setActionMessage(err.message || 'Could not update tracked application.')
    }
  }

  const handleQuickTrack = async (scheme) => {
    const alreadyTracked = trackedApps.some((item) => item.schemeId === scheme.id)
    if (alreadyTracked) {
      handleSelectTab('tracker')
      return
    }
    await handleUpsertTracked({
      schemeId: scheme.id,
      schemeName: scheme.name,
      status: 'Interested',
      notes: '',
    })
  }

  const handleDeleteTracked = async (schemeId) => {
    try {
      const res = await deleteTrackedApplication(schemeId, trackedApps)
      setTrackedApps(res.trackedApps)
    } catch (err) {
      setActionMessage(err.message || 'Could not remove tracked application.')
    }
  }

  const completionPercent = computeProfileCompletion(profile)

  // Match calculation derived strictly from profile + verified schemes
  const eligibleMatches = useMemo(() => {
    if (!profile.state && !profile.educationLevel) return []
    return schemes.filter((scheme) => {
      const matchesEdu =
        !profile.educationLevel ||
        !Array.isArray(scheme.educationLevels) ||
        scheme.educationLevels.includes(profile.educationLevel)
      const matchesState =
        !profile.state ||
        profile.state === 'All India / Central Schemes' ||
        !Array.isArray(scheme.states) ||
        scheme.states.includes('All India / Central Schemes') ||
        scheme.states.includes(profile.state)
      return matchesEdu && matchesState
    })
  }, [schemes, profile])

  const filteredSchemes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return schemes.filter((scheme) => {
      if (activeTab === 'scholarships') {
        const isScholarship =
          scheme.category.toLowerCase().includes('scholarship') ||
          scheme.filterTags?.includes('Scholarship')
        if (!isScholarship) return false
      }

      if (activeTab === 'saved' && !savedIds.includes(scheme.id)) {
        return false
      }

      if (
        (activeTab === 'overview' || activeTab === 'find-schemes') &&
        categoryFilter !== 'All'
      ) {
        const matchesCat =
          scheme.filterTags?.includes(categoryFilter) ||
          scheme.category.toLowerCase().includes(categoryFilter.toLowerCase())
        if (!matchesCat) return false
      }

      if (!query) return true
      return (
        scheme.name.toLowerCase().includes(query) ||
        scheme.category.toLowerCase().includes(query) ||
        scheme.shortDescription?.toLowerCase().includes(query) ||
        scheme.eligibilitySummary?.toLowerCase().includes(query)
      )
    })
  }, [schemes, activeTab, savedIds, categoryFilter, searchQuery])

  const inProgressCount = trackedApps.filter(
    (app) => app.status !== 'Approved' && app.status !== 'Rejected'
  ).length

  const upcomingDeadlinesCount = schemes.filter(
    (s) => savedIds.includes(s.id) && Boolean(s.verifiedDeadlineIso)
  ).length

  const renderSchemeGrid = (list, emptyTitle, emptyDesc) => {
    if (list.length === 0) {
      return (
        <EmptyState
          icon={Compass}
          title={emptyTitle}
          description={emptyDesc}
          actionLabel={categoryFilter !== 'All' || searchQuery ? 'Reset Filters' : 'Update Profile'}
          onAction={() => {
            if (categoryFilter !== 'All' || searchQuery) {
              setCategoryFilter('All')
              setSearchQuery('')
            } else {
              handleSelectTab('profile')
            }
          }}
        />
      )
    }

    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {list.map((scheme) => (
          <RecommendedSchemeCard
            key={scheme.id}
            scheme={scheme}
            isSaved={savedIds.includes(scheme.id)}
            isTracked={trackedApps.some((a) => a.schemeId === scheme.id)}
            onViewDetails={handleOpenDetails}
            onToggleSave={handleToggleSave}
            onTrackScheme={handleQuickTrack}
          />
        ))}
      </div>
    )
  }

  return (
    <DashboardLayout
      user={user}
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      notifications={notifications}
      savedCount={savedIds.length}
      onLogout={handleLogout}
    >
      {loading ? (
        <LoadingSkeleton />
      ) : loadError ? (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              <div>
                <p className="font-bold">Could not load dashboard workspace</p>
                <p className="mt-1">{loadError}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => fetchWorkspace()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-7">
          {actionMessage && (
            <div
              role="status"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200"
            >
              {actionMessage}
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <>
              <WelcomeBanner
                onFindSchemes={() => handleSelectTab('find-schemes')}
                onUpdateProfile={() => handleSelectTab('profile')}
                completionPercent={completionPercent}
              />

              {/* 4 Summary Cards */}
              <section aria-label="Dashboard summary">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard
                    label="Eligible Matches"
                    value={
                      profile.state || profile.educationLevel
                        ? eligibleMatches.length
                        : 'Not available yet'
                    }
                    hint={
                      profile.state || profile.educationLevel
                        ? 'Based on your saved profile criteria'
                        : 'Complete your profile to calculate matches'
                    }
                    icon={CheckCircle2}
                    accent="teal"
                  />
                  <StatCard
                    label="Saved Schemes"
                    value={savedIds.length}
                    hint={
                      savedIds.length > 0
                        ? 'Bookmarked for quick reference'
                        : 'Bookmark schemes to track them here'
                    }
                    icon={Bookmark}
                    accent="navy"
                  />
                  <StatCard
                    label="Applications in Progress"
                    value={inProgressCount}
                    hint={
                      inProgressCount > 0
                        ? 'Self-tracked active applications'
                        : 'No active tracked applications yet'
                    }
                    icon={ClipboardCheck}
                    accent="teal"
                  />
                  <StatCard
                    label="Upcoming Deadlines"
                    value={upcomingDeadlinesCount}
                    hint={
                      upcomingDeadlinesCount > 0
                        ? 'Verified cutoff dates approaching'
                        : 'No verified fixed deadlines saved'
                    }
                    icon={CalendarClock}
                    accent="navy"
                  />
                </div>
              </section>

              {/* Main 2-Column Workspace */}
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
                <div className="space-y-7 lg:col-span-8">
                  {/* Recommended for You */}
                  <section aria-labelledby="recommended-heading">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <h2
                          id="recommended-heading"
                          className="font-display text-xl font-bold text-navy-900 dark:text-white"
                        >
                          Recommended for You
                        </h2>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                          Verified opportunities with official links and eligibility summaries.
                        </p>
                      </div>
                    </div>

                    <div
                      className="mt-4 flex flex-wrap gap-2"
                      role="tablist"
                      aria-label="Filter recommended schemes"
                    >
                      {CATEGORY_FILTERS.map((cat) => {
                        const active = categoryFilter === cat
                        return (
                          <button
                            key={cat}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setCategoryFilter(cat)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                              active
                                ? 'bg-navy-900 text-white shadow-xs dark:bg-teal-500 dark:text-navy-950'
                                : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-navy-900 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-white'
                            }`}
                          >
                            {cat}
                          </button>
                        )
                      })}
                    </div>

                    <div className="mt-5">
                      {renderSchemeGrid(
                        filteredSchemes,
                        'No schemes match the current filter',
                        'Try selecting another category or clearing your search query.'
                      )}
                    </div>
                  </section>

                  {/* Compact Eligibility Profile Completion */}
                  <EligibilityProfileCard
                    profile={profile}
                    onSaveProfile={handleSaveProfile}
                    compact
                  />

                  {/* Application Tracker */}
                  <ApplicationTracker
                    schemes={schemes}
                    trackedApps={trackedApps}
                    onUpsertApp={handleUpsertTracked}
                    onDeleteApp={handleDeleteTracked}
                    onExploreSchemes={() => handleSelectTab('find-schemes')}
                    onViewDetails={handleOpenDetails}
                  />
                </div>

                {/* Right Deadline & Activity Panel */}
                <div className="lg:col-span-4">
                  <DeadlinePanel
                    schemes={schemes}
                    savedIds={savedIds}
                    recentlyViewedIds={recentlyViewedIds}
                    onViewDetails={handleOpenDetails}
                  />
                </div>
              </div>
            </>
          )}

          {/* FIND SCHEMES TAB */}
          {activeTab === 'find-schemes' && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy-900 dark:text-white">
                    Find Schemes
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Explore verified schemes filtered by category or search keywords.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectTab('profile')}
                  className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                  <span>Edit Eligibility Filters</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORY_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      categoryFilter === cat
                        ? 'bg-navy-900 text-white dark:bg-teal-500 dark:text-navy-950'
                        : 'border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {renderSchemeGrid(
                filteredSchemes,
                'No matching schemes found',
                'Adjust your category filter or search bar query to view available schemes.'
              )}
            </div>
          )}

          {/* SCHOLARSHIPS TAB */}
          {activeTab === 'scholarships' && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Education Financial Support
                  </span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-navy-900 dark:text-white">
                  Scholarships
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Verified educational scholarships with direct official portal attribution.
                </p>
              </div>

              {renderSchemeGrid(
                filteredSchemes,
                'No scholarships match your search',
                'Clear your search query or update your education profile.'
              )}
            </div>
          )}

          {/* SAVED SCHEMES TAB */}
          {activeTab === 'saved' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-navy-900 dark:text-white">
                  Saved Schemes
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Opportunities you bookmarked for quick review and application planning.
                </p>
              </div>

              {renderSchemeGrid(
                filteredSchemes,
                'No saved schemes yet',
                'Click the bookmark icon on any scheme card to save it here for easy access.'
              )}
            </div>
          )}

          {/* APPLICATION TRACKER TAB */}
          {activeTab === 'tracker' && (
            <ApplicationTracker
              schemes={schemes}
              trackedApps={trackedApps}
              onUpsertApp={handleUpsertTracked}
              onDeleteApp={handleDeleteTracked}
              onExploreSchemes={() => handleSelectTab('find-schemes')}
              onViewDetails={handleOpenDetails}
            />
          )}

          {/* ELIGIBILITY PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="mx-auto max-w-3xl">
              <EligibilityProfileCard profile={profile} onSaveProfile={handleSaveProfile} />
            </div>
          )}

          {/* FEEDBACK & SUPPORT TAB */}
          {activeTab === 'feedback' && <FeedbackForm />}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <section
              className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-navy-900"
              aria-labelledby="settings-heading"
            >
              <div className="flex items-start gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-teal-400 dark:bg-teal-500/15 dark:text-teal-300"
                  aria-hidden="true"
                >
                  <SettingsIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="settings-heading"
                    className="font-display text-lg font-bold text-navy-900 dark:text-white"
                  >
                    Account Settings
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    Manage appearance, session security, and account preferences.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <div>
                    <p className="text-sm font-semibold text-navy-900 dark:text-white">
                      Color Appearance
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Current theme: {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-navy-800"
                  >
                    Switch to {theme === 'dark' ? 'Light' : 'Dark'}
                  </button>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <Shield className="mt-0.5 h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400" />
                  <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <p className="text-sm font-semibold text-navy-900 dark:text-white">
                      Session &amp; Security Status
                    </p>
                    <p className="mt-1">
                      Authenticated session active via HttpOnly cookie. Passwords and secrets are
                      never stored in browser client state.
                    </p>
                  </div>
                </div>

                <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-rose-700"
                  >
                    Logout of Session
                  </button>
                </div>
              </div>
            </section>
          )}
        </div>
      )}

      <SchemeDetailModal
        scheme={selectedScheme}
        onClose={() => setSelectedScheme(null)}
        isSaved={selectedScheme ? savedIds.includes(selectedScheme.id) : false}
        onToggleSave={handleToggleSave}
      />
    </DashboardLayout>
  )
}
