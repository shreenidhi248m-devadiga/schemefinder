import { VERIFIED_SCHEMES } from '../data/schemes'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '')

export const TRACKER_STATUSES = [
  'Interested',
  'Preparing Documents',
  'Applied',
  'Under Review',
  'Approved',
  'Rejected',
]

export const EMPTY_PROFILE = {
  state: '',
  district: '',
  educationLevel: '',
  courseOrQualification: '',
  incomeRange: '',
  additionalNotes: '',
}

export const SAMPLE_AUTOFILL_PROFILE = {
  state: 'Maharashtra',
  district: 'Pune',
  educationLevel: 'undergraduate',
  courseOrQualification: 'B.Tech Computer Science',
  incomeRange: '2.5-4.5-lakh',
  additionalNotes: 'Looking for central & state merit scholarships.',
}

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
    ...options,
  })

  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    throw new Error('The service is not available right now. Please try again later.')
  }

  const payload = await response.json()
  if (!response.ok) {
    throw new Error(payload?.message || `Request failed (HTTP ${response.status}).`)
  }
  return payload
}

export async function loadDashboardWorkspace(signal) {
  const payload = await apiRequest('/api/dashboard', { method: 'GET', signal })
  return {
    schemes: Array.isArray(payload.schemes) ? payload.schemes : VERIFIED_SCHEMES,
    profile: { ...EMPTY_PROFILE, ...(payload.profile || {}) },
    savedIds: Array.isArray(payload.savedIds) ? payload.savedIds : [],
    trackedApps: Array.isArray(payload.trackedApps) ? payload.trackedApps : [],
    recentlyViewedIds: Array.isArray(payload.recentlyViewedIds) ? payload.recentlyViewedIds : [],
    ratings: payload.ratings && typeof payload.ratings === 'object' ? payload.ratings : {},
    notifications: Array.isArray(payload.notifications) ? payload.notifications : [],
    alertPreferences: {
      notifyOnNewScholarship: payload.alertPreferences?.notifyOnNewScholarship !== false,
    },
  }
}

export async function saveProfile(profile) {
  const payload = await apiRequest('/api/profile', {
    method: 'PUT',
    body: JSON.stringify(profile),
  })
  return { persistedToBackend: true, profile: payload.profile || profile }
}

export async function toggleSchemeBookmark(schemeId, currentSavedIds) {
  const isSaved = currentSavedIds.includes(schemeId)
  const payload = await apiRequest(`/api/bookmarks/${encodeURIComponent(schemeId)}`, {
    method: isSaved ? 'DELETE' : 'POST',
  })
  return {
    persistedToBackend: true,
    savedIds: Array.isArray(payload.savedIds) ? payload.savedIds : currentSavedIds,
  }
}

export async function saveTrackedApplication(entry, currentApps) {
  const payload = await apiRequest('/api/applications', {
    method: 'PUT',
    body: JSON.stringify(entry),
  })
  return {
    persistedToBackend: true,
    trackedApps: Array.isArray(payload.trackedApps) ? payload.trackedApps : currentApps,
  }
}

export async function deleteTrackedApplication(schemeId, currentApps) {
  const payload = await apiRequest(`/api/applications/${encodeURIComponent(schemeId)}`, {
    method: 'DELETE',
  })
  return {
    persistedToBackend: true,
    trackedApps: Array.isArray(payload.trackedApps) ? payload.trackedApps : currentApps,
  }
}

export function recordRecentlyViewed(schemeId, currentViewedIds) {
  const nextViewed = [schemeId, ...currentViewedIds.filter((id) => id !== schemeId)].slice(0, 5)
  apiRequest('/api/recent', {
    method: 'POST',
    body: JSON.stringify({ schemeId }),
  }).catch(() => {
    // Non-blocking history sync
  })
  return nextViewed
}

export async function submitUserFeedback({ category, message, rating }) {
  const payload = await apiRequest('/api/feedback', {
    method: 'POST',
    body: JSON.stringify({ category, message, rating }),
  })
  return {
    submitted: true,
    message: payload.message || 'Thanks. Your feedback has been sent.',
  }
}

export async function fetchUserNotifications(signal) {
  const payload = await apiRequest('/api/notifications', { method: 'GET', signal })
  return {
    notifications: Array.isArray(payload.notifications) ? payload.notifications : [],
    alertPreferences: {
      notifyOnNewScholarship: payload.alertPreferences?.notifyOnNewScholarship !== false,
    },
  }
}

export async function markNotificationRead(notificationId) {
  const payload = await apiRequest(
    `/api/notifications/${encodeURIComponent(notificationId)}/read`,
    { method: 'PATCH' }
  )
  return Array.isArray(payload.notifications) ? payload.notifications : []
}

export async function markAllNotificationsRead() {
  const payload = await apiRequest('/api/notifications/read-all', { method: 'POST' })
  return Array.isArray(payload.notifications) ? payload.notifications : []
}

export async function dismissNotification(notificationId) {
  const payload = await apiRequest(
    `/api/notifications/${encodeURIComponent(notificationId)}`,
    { method: 'DELETE' }
  )
  return Array.isArray(payload.notifications) ? payload.notifications : []
}

export async function publishNewScholarship(schemePayload) {
  return apiRequest('/api/schemes', {
    method: 'POST',
    body: JSON.stringify(schemePayload),
  })
}

export async function saveAlertPreferences(alertPreferences) {
  const payload = await apiRequest('/api/alert-preferences', {
    method: 'PUT',
    body: JSON.stringify(alertPreferences),
  })
  return {
    notifyOnNewScholarship: payload.alertPreferences?.notifyOnNewScholarship !== false,
  }
}
