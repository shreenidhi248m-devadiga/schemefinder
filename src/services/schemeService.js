import { VERIFIED_FEATURED_SCHEMES } from '../data/schemes'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '')

export function getApiBaseUrl() {
  return API_BASE_URL
}

/**
 * Authenticates or registers a user against the backend API (/api/auth/login or /api/auth/signup).
 */
export async function authenticateUser({ mode, payload }) {
  const endpoint = mode === 'signup' ? '/api/auth/signup' : '/api/auth/login'
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    throw new Error(
      'Authentication server is unavailable in this environment. Configure VITE_API_BASE_URL to connect.'
    )
  }

  const data = await response.json()
  if (!response.ok) {
    throw new Error(data?.message || `Authentication request failed (HTTP ${response.status}).`)
  }
  return data
}

/**
 * Fetches featured schemes from the backend API when configured.
 * Uses verified static central scheme records when no backend URL is set.
 */
export async function fetchFeaturedSchemes(signal) {
  if (!API_BASE_URL) {
    return {
      source: 'verified-static',
      schemes: VERIFIED_FEATURED_SCHEMES,
    }
  }

  const response = await fetch(`${API_BASE_URL}/api/schemes/featured`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Unable to load featured schemes (HTTP ${response.status}).`)
  }

  const payload = await response.json()
  const schemes = Array.isArray(payload) ? payload : payload?.schemes || []

  return {
    source: 'backend',
    schemes,
  }
}

/**
 * Queries the real backend eligibility-matching endpoint when configured.
 * Never returns fabricated search results when disconnected.
 */
export async function searchEligibleSchemes({ state, educationLevel, category }, signal) {
  if (!API_BASE_URL) {
    return {
      connected: false,
      results: [],
      message:
        'Live scheme matching is not connected to a backend API in this environment yet. Connect your scheme-matching endpoint via VITE_API_BASE_URL to retrieve personalized database matches.',
    }
  }

  const params = new URLSearchParams({
    state,
    educationLevel,
    category,
  })

  const response = await fetch(`${API_BASE_URL}/api/schemes/match?${params.toString()}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Scheme matching request failed (HTTP ${response.status}).`)
  }

  const payload = await response.json()
  return {
    connected: true,
    results: Array.isArray(payload) ? payload : payload?.schemes || [],
    message: payload?.message || '',
  }
}
