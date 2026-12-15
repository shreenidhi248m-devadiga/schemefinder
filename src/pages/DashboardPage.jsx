import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  BellRing,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import {
  deleteTrackedApplication,
  dismissNotification,
  fetchUserNotifications,
  loadDashboardWorkspace,
  markAllNotificationsRead,
  markNotificationRead,
  publishNewScholarship,
  recordRecentlyViewed,
  saveAlertPreferences,
  saveProfile,
  saveTrackedApplication,
  toggleSchemeBookmark,
} from '../services/dashboardService'
import { fetchAllSchemes } from '../services/schemeService'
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
import { AccountSettings } from '../components/dashboard/AccountSettings'
import { LoadingSkeleton } from '../components/dashboard/LoadingSkeleton'
import { EmptyState } from '../components/dashboard/EmptyState'
import { SchemeDetailModal } from '../components/SchemeDetailModal'
import { OverviewSchemeFinder } from '../components/dashboard/OverviewSchemeFinder'
import { PublishScholarshipModal } from '../components/dashboard/PublishScholarshipModal'
import { SCHEME_CATEGORIES } from '../data/options'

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

const SCHEME_TYPE_KEYWORDS = {
  scholarships: ['scholarship'],
  skills: ['skills & jobs'],
  welfare: ['financial assistance', 'women & child welfare', 'women & children', 'financial services'],
  agriculture: ['agriculture'],
  healthcare: ['healthcare'],
  entrepreneurship: ['small business'],
}

function matchesSchemeType(scheme, type) {
  if (!type) return true
  const keywords = SCHEME_TYPE_KEYWORDS[type]
  if (!keywords) return false
  const searchableFields = [scheme.category, ...(scheme.filterTags || [])]
    .filter(Boolean)
    .map((value) => value.toLowerCase())
  return keywords.some((keyword) =>
    searchableFields.some((value) => value.includes(keyword))
  )
}

export function DashboardPage() {
  const { tab } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const activeTab = VALID_TABS.has(tab) ? tab : 'overview'

  const { user, authLoading, isAuthenticated, pendingSearch, clearPendingSearch, logout } =
    useAuth()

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
  const [alertPreferences, setAlertPreferences] = useState({ notifyOnNewScholarship: true })
  const [publishModalOpen, setPublishModalOpen] = useState(false)
  const [liveAlertNotice, setLiveAlertNotice] = useState(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [showAllCatalog, setShowAllCatalog] = useState(() => searchParams.get('view') === 'all')
  const [appliedSearchCriteria, setAppliedSearchCriteria] = useState(null)
  const [selectedScheme, setSelectedScheme] = useState(null)
  const [actionMessage, setActionMessage] = useState('')
  const pendingSearchRef = useRef(pendingSearch)
  pendingSearchRef.current = pendingSearch
  const seenNotificationIdsRef = useRef(new Set())
  const notificationsInitializedRef = useRef(false)

  const fetchWorkspace = useCallback(async (signal) => {
    setLoading(true)
    setLoadError('')
    try {
      const pending = pendingSearchRef.current
      const data = await loadDashboardWorkspace(signal)
      setSchemes(data.schemes)
      setProfile((prev) => ({
        ...data.profile,
        state: pending?.state || data.profile.state || prev.state,
        educationLevel:
          pending?.educationLevel || data.profile.educationLevel || prev.educationLevel,
      }))
      if (pending && (pending.state || pending.educationLevel || pending.category)) {
        setAppliedSearchCriteria(pending)
      }
      setSavedIds(data.savedIds)
      setTrackedApps(data.trackedApps)
      setRecentlyViewedIds(data.recentlyViewedIds)
      setNotifications(data.notifications)
      setAlertPreferences(data.alertPreferences)
      seenNotificationIdsRef.current = new Set(data.notifications.map((n) => n.id))
      notificationsInitializedRef.current = true
      if (pending) {
        clearPendingSearch()
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setLoadError(err.message || 'Unable to load dashboard data.')
      }
    } finally {
      setLoading(false)
    }
  }, [clearPendingSearch])

  useEffect(() => {
    if (!isAuthenticated) return
    const controller = new AbortController()
    fetchWorkspace(controller.signal)
    return () => controller.abort()
  }, [isAuthenticated, fetchWorkspace])

  // Real-time polling for newly added scholarship notifications matching this user
  useEffect(() => {
    if (!isAuthenticated) return
    let active = true

    const syncNotifications = async () => {
      try {
        const res = await fetchUserNotifications()
        if (!active) return
        const incoming = res.notifications || []
        setNotifications(incoming)
        setAlertPreferences(res.alertPreferences)

        if (notificationsInitializedRef.current) {
          const newlyArrived = incoming.filter(
            (n) => !n.read && !seenNotificationIdsRef.current.has(n.id)
          )
          if (newlyArrived.length > 0) {
            for (const note of newlyArrived) {
              seenNotificationIdsRef.current.add(note.id)
            }
            const latest = newlyArrived[0]
            setLiveAlertNotice(latest)

            try {
              const updatedSchemes = await fetchAllSchemes()
              if (active) setSchemes(updatedSchemes)
            } catch {
              // Keep existing scheme list if refresh fails
            }

            if (
              typeof window !== 'undefined' &&
              'Notification' in window &&
              window.Notification.permission === 'granted'
            ) {
              try {
                new window.Notification(latest.title || 'New Scholarship Match', {
                  body: latest.message,
                })
              } catch {
                // Ignore browser notification errors
              }
            }
          }
        } else {
          seenNotificationIdsRef.current = new Set(incoming.map((n) => n.id))
          notificationsInitializedRef.current = true
        }
      } catch {
        // Ignore transient background poll errors
      }
    }

    const intervalId = window.setInterval(syncNotifications, 8000)
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        syncNotifications()
      }
    }
    window.addEventListener('focus', handleVisibilityOrFocus)
    document.addEventListener('visibilitychange', handleVisibilityOrFocus)

    return () => {
      active = false
      window.clearInterval(intervalId)
      window.removeEventListener('focus', handleVisibilityOrFocus)
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus)
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (appliedSearchCriteria) {
      document.getElementById('recommended-heading')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }, [appliedSearchCriteria])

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
    setAppliedSearchCriteria(null)
    return res
  }

  const handleOverviewSearch = (criteria) => {
    setAppliedSearchCriteria(criteria)
    setShowAllCatalog(false)
    setCategoryFilter('All')
    setSearchQuery('')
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

  const handleSelectNotification = async (note) => {
    if (!note) return
    if (!note.read) {
      try {
        const updated = await markNotificationRead(note.id)
        setNotifications(updated)
      } catch {
        // Optimistic read fallback
        setNotifications((prev) =>
          prev.map((item) => (item.id === note.id ? { ...item, read: true } : item))
        )
      }
    }

    if (liveAlertNotice?.id === note.id) {
      setLiveAlertNotice(null)
    }

    let targetScheme = schemes.find((s) => s.id === note.schemeId)
    if (!targetScheme && note.schemeId) {
      try {
        const latestSchemes = await fetchAllSchemes()
        setSchemes(latestSchemes)
        targetScheme = latestSchemes.find((s) => s.id === note.schemeId)
      } catch {
        // Ignore
      }
    }
    if (targetScheme) {
      handleOpenDetails(targetScheme)
    }
  }

  const handleMarkAllRead = async () => {
    try {
      const updated = await markAllNotificationsRead()
      setNotifications(updated)
      setLiveAlertNotice(null)
    } catch (err) {
      setActionMessage(err.message || 'Could not mark notifications as read.')
    }
  }

  const handleDismissNotification = async (noteId) => {
    try {
      const updated = await dismissNotification(noteId)
      setNotifications(updated)
      if (liveAlertNotice?.id === noteId) {
        setLiveAlertNotice(null)
      }
    } catch (err) {
      setActionMessage(err.message || 'Could not dismiss notification.')
    }
  }

  const handlePublishScholarship = async (payload) => {
    const res = await publishNewScholarship(payload)
    if (res.scheme) {
      setSchemes((prev) => [res.scheme, ...prev.filter((s) => s.id !== res.scheme.id)])
    }
    const notifRes = await fetchUserNotifications()
    setNotifications(notifRes.notifications)
    seenNotificationIdsRef.current = new Set(notifRes.notifications.map((n) => n.id))

    if (res.matchedCurrentUser) {
      const latestMatch = notifRes.notifications.find((n) => n.schemeId === res.scheme?.id)
      if (latestMatch) setLiveAlertNotice(latestMatch)
    }

    const countText =
      res.notifiedUsersCount === 1
        ? '1 related user was notified.'
        : `${res.notifiedUsersCount} related users were notified.`
    setActionMessage(`"${res.scheme?.name}" published. ${countText}`)
  }

  const handleToggleAlertPreference = async (prefs) => {
    const updated = await saveAlertPreferences(prefs)
    setAlertPreferences(updated)
  }

  const completionPercent = computeProfileCompletion(profile)
  const matchProfile = appliedSearchCriteria || profile
  const hasEligibilityProfile = Boolean(matchProfile.state && matchProfile.educationLevel)

  // Show recommendations only when both required profile fields are available.
  const eligibleMatches = useMemo(() => {
    if (!matchProfile.state || !matchProfile.educationLevel) return []
    return schemes.filter((scheme) => {
      const matchesEdu =
        Array.isArray(scheme.educationLevels) &&
        scheme.educationLevels.includes(matchProfile.educationLevel)
      const matchesState =
        Array.isArray(scheme.states) &&
        (scheme.states.includes('All India / Central Schemes') ||
          (matchProfile.state !== 'All India / Central Schemes' &&
            scheme.states.includes(matchProfile.state)))
      return matchesEdu && matchesState && matchesSchemeType(scheme, matchProfile.category)
    })
  }, [schemes, matchProfile])

  const filteredSchemes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const sourceSchemes =
      activeTab === 'saved' || (activeTab === 'find-schemes' && showAllCatalog)
        ? schemes
        : eligibleMatches
    return sourceSchemes.filter((scheme) => {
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
  }, [schemes, eligibleMatches, activeTab, savedIds, categoryFilter, searchQuery, showAllCatalog])

  const inProgressCount = trackedApps.filter(
    (app) => app.status !== 'Approved' && app.status !== 'Rejected'
  ).length

  const upcomingDeadlinesCount = schemes.filter(
    (s) => savedIds.includes(s.id) && Boolean(s.verifiedDeadlineIso)
  ).length

  const renderSchemeGrid = (list, emptyTitle, emptyDesc) => {
    if (list.length === 0) {
      const needsProfile =
        activeTab !== 'saved' &&
        !(activeTab === 'find-schemes' && showAllCatalog) &&
        (!matchProfile.state || !matchProfile.educationLevel)
      const canResetFilters = categoryFilter !== 'All' || searchQuery
      return (
        <EmptyState
          icon={Compass}
          title={needsProfile ? 'Complete your profile to see matches' : emptyTitle}
          description={
            needsProfile
              ? 'Add your state and education level to see related schemes and scholarships.'
              : emptyDesc
          }
          actionLabel={needsProfile ? 'Update Profile' : canResetFilters ? 'Reset Filters' : 'Update Profile'}
          onAction={() => {
            if (needsProfile) {
              handleSelectTab('profile')
            } else if (canResetFilters) {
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
      onSelectNotification={handleSelectNotification}
      onMarkAllRead={handleMarkAllRead}
      onDismissNotification={handleDismissNotification}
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
                <p className="font-bold">Could not load your dashboard</p>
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
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium ${
                actionMessage.toLowerCase().startsWith('could not')
                  ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/50 dark:text-rose-200'
                  : 'border-teal-200 bg-teal-50 text-teal-900 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-200'
              }`}
            >
              <span>{actionMessage}</span>
              <button
                type="button"
                onClick={() => setActionMessage('')}
                aria-label="Dismiss message"
                className="rounded-md p-1 opacity-75 hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          {liveAlertNotice && (
            <div
              role="status"
              className="flex flex-col justify-between gap-3 rounded-2xl border border-teal-300/80 bg-gradient-to-r from-teal-50 via-white to-teal-50/70 px-4 py-3.5 shadow-sm sm:flex-row sm:items-center dark:border-teal-500/40 dark:from-teal-500/15 dark:via-navy-900 dark:to-teal-500/10"
            >
              <div className="flex items-start gap-3">
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-teal-400 dark:bg-teal-500 dark:text-navy-950"
                  aria-hidden="true"
                >
                  <BellRing className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-navy-900 dark:text-white">
                    {liveAlertNotice.title}: {liveAlertNotice.schemeName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    {liveAlertNotice.matchReason || liveAlertNotice.message}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => handleSelectNotification(liveAlertNotice)}
                  className="rounded-xl bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
                >
                  View Scholarship
                </button>
                <button
                  type="button"
                  onClick={() => setLiveAlertNotice(null)}
                  aria-label="Dismiss alert"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-navy-800 dark:hover:text-slate-200"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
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

              <OverviewSchemeFinder
                initialState={appliedSearchCriteria?.state || profile.state}
                initialEducationLevel={appliedSearchCriteria?.educationLevel || profile.educationLevel}
                initialCategory={appliedSearchCriteria?.category || ''}
                onSearch={handleOverviewSearch}
                onShowAllSchemes={() => {
                  setShowAllCatalog(true)
                  setCategoryFilter('All')
                  setSearchQuery('')
                  navigate('/dashboard/find-schemes?view=all')
                }}
              />

              {/* 4 Summary Cards */}
              <section aria-label="Dashboard summary">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard
                    label="Matching Schemes"
                    value={
                      hasEligibilityProfile ? eligibleMatches.length : 'Not available yet'
                    }
                    hint={
                      hasEligibilityProfile
                        ? 'Based on your state and education'
                        : 'Add your state and education to find matches'
                    }
                    icon={CheckCircle2}
                    accent="teal"
                  />
                  <StatCard
                    label="Saved Schemes"
                    value={savedIds.length}
                    hint={
                      savedIds.length > 0
                        ? 'Saved for later'
                        : 'Save schemes to find them here'
                    }
                    icon={Bookmark}
                    accent="navy"
                  />
                  <StatCard
                    label="Active Applications"
                    value={inProgressCount}
                    hint={
                      inProgressCount > 0
                        ? 'Applications you are tracking'
                        : 'No applications yet'
                    }
                    icon={ClipboardCheck}
                    accent="teal"
                  />
                  <StatCard
                    label="Upcoming Deadlines"
                    value={upcomingDeadlinesCount}
                    hint={
                      upcomingDeadlinesCount > 0
                        ? 'Confirmed dates coming up'
                        : 'No confirmed dates saved'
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
                          {appliedSearchCriteria
                            ? `Matches for ${SCHEME_CATEGORIES.find((item) => item.value === appliedSearchCriteria.category)?.label || 'your selected type'}, based on your state and education.`
                            : 'Matches based on your state and education level.'}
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
                        'No schemes match these filters',
                        'Try another type or clear your search.'
                      )}
                    </div>
                  </section>

                  {/* Compact Eligibility Profile Completion */}
                  <EligibilityProfileCard
                    profile={profile}
                    onSaveProfile={handleSaveProfile}
                    compact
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
                    Search schemes that match your state and education level.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSelectTab('profile')}
                    className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    <span>Edit Profile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAllCatalog((prev) => {
                        const next = !prev
                        if (next) {
                          setCategoryFilter('All')
                          setSearchQuery('')
                        }
                        return next
                      })
                    }}
                    aria-pressed={showAllCatalog}
                    className={`inline-flex w-fit cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0 ${
                      showAllCatalog
                        ? 'bg-navy-900 text-white hover:bg-navy-800 dark:bg-white dark:text-navy-950 dark:hover:bg-slate-100'
                        : 'bg-teal-600 text-white shadow-teal-900/15 hover:bg-teal-700 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400'
                    }`}
                  >
                    {showAllCatalog ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Showing All · Back to My Matches</span>
                      </>
                    ) : (
                      <>
                        <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>View All Scholarships &amp; Schemes</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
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
                'Try another type or clear your search.'
              )}
            </div>
          )}

          {/* SCHOLARSHIPS TAB */}
          {activeTab === 'scholarships' && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Help with education costs
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-bold text-navy-900 dark:text-white">
                    Scholarships
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Scholarships that match your state and education level.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPublishModalOpen(true)}
                  className="inline-flex w-fit items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:hover:bg-teal-400"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Scholarship</span>
                </button>
              </div>

              {renderSchemeGrid(
                filteredSchemes,
                'No scholarships found',
                'Clear your search or update your education details.'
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
                  Schemes you saved for later.
                </p>
              </div>

              {renderSchemeGrid(
                filteredSchemes,
                'No saved schemes yet',
                'Select the bookmark on a scheme to save it here.'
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
            <AccountSettings
              user={user}
              completionPercent={completionPercent}
              savedCount={savedIds.length}
              trackedCount={trackedApps.length}
              alertPreferences={alertPreferences}
              onToggleAlertPreference={handleToggleAlertPreference}
              onEditProfile={() => handleSelectTab('profile')}
              onLogout={handleLogout}
            />
          )}
        </div>
      )}

      <SchemeDetailModal
        scheme={selectedScheme}
        onClose={() => setSelectedScheme(null)}
        isSaved={selectedScheme ? savedIds.includes(selectedScheme.id) : false}
        onToggleSave={handleToggleSave}
      />

      <PublishScholarshipModal
        open={publishModalOpen}
        onClose={() => setPublishModalOpen(false)}
        onPublish={handlePublishScholarship}
      />
    </DashboardLayout>
  )
}
