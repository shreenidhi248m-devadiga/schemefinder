import { VERIFIED_FEATURED_SCHEMES, VERIFIED_SCHEMES } from '../data/schemes'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '')

const CATEGORY_MATCH_KEYWORDS = {
  scholarships: ['scholarship', 'education'],
  skills: ['skills & jobs', 'skill development', 'employment'],
  welfare: ['financial assistance', 'women & child welfare', 'women & children', 'financial services'],
  agriculture: ['agriculture'],
  healthcare: ['healthcare'],
  entrepreneurship: ['small business', 'entrepreneurship'],
}

export function filterVerifiedSchemes({ state, educationLevel, category }) {
  const keywords = CATEGORY_MATCH_KEYWORDS[category] || []

  return VERIFIED_SCHEMES.filter((scheme) => {
    const matchesState =
      !state ||
      state === 'All India / Central Schemes' ||
      !Array.isArray(scheme.states) ||
      scheme.states.includes('All India / Central Schemes') ||
      scheme.states.includes(state)

    const matchesEdu =
      !educationLevel ||
      !Array.isArray(scheme.educationLevels) ||
      scheme.educationLevels.includes(educationLevel)

    const searchable = [scheme.category, ...(scheme.filterTags || [])]
      .filter(Boolean)
      .map((val) => val.toLowerCase())

    const matchesCategory =
      keywords.length === 0 ||
      keywords.some((kw) => searchable.some((val) => val.includes(kw)))

    return matchesState && matchesEdu && matchesCategory
  })
}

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
      'The sign-in service is not available right now. Please try again later.'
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
    throw new Error('Could not load schemes. Please try again.')
  }

  const payload = await response.json()
  const schemes = Array.isArray(payload) ? payload : payload?.schemes || []

  return {
    source: 'backend',
    schemes,
  }
}

/**
 * Fetches the full scheme & scholarship catalog (static verified + newly added).
 */
export async function fetchAllSchemes(signal) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/schemes`, {
      method: 'GET',
      credentials: 'include',
      headers: { Accept: 'application/json' },
      signal,
    })
    const contentType = response.headers.get('content-type') || ''
    if (!response.ok || !contentType.includes('application/json')) {
      return VERIFIED_SCHEMES
    }
    const payload = await response.json()
    return Array.isArray(payload?.schemes) ? payload.schemes : VERIFIED_SCHEMES
  } catch (err) {
    if (err.name === 'AbortError') throw err
    return VERIFIED_SCHEMES
  }
}

/**
 * Queries the backend eligibility-matching endpoint and falls back to
 * verified static records if no external matching endpoint is mounted.
 */
export async function searchEligibleSchemes({ state, educationLevel, category }, signal) {
  const params = new URLSearchParams({
    state,
    educationLevel,
    category,
  })

  const response = await fetch(`${API_BASE_URL}/api/schemes/match?${params.toString()}`, {
    method: 'GET',
    credentials: 'include',
    headers: { Accept: 'application/json' },
    signal,
  })

  if (response.status === 401) {
    const err = new Error('Authentication required.')
    err.status = 401
    throw err
  }

  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    return {
      connected: true,
      results: filterVerifiedSchemes({ state, educationLevel, category }),
      message: '',
    }
  }

  const payload = await response.json()
  if (!response.ok) {
    throw new Error(payload?.message || `Scheme matching request failed (HTTP ${response.status}).`)
  }

  return {
    connected: true,
    results: Array.isArray(payload) ? payload : payload?.schemes || [],
    message: payload?.message || '',
  }
}

export async function fetchSchemeRatings(signal) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/ratings`, {
      method: 'GET',
      credentials: 'include',
      headers: { Accept: 'application/json' },
      signal,
    })
    const contentType = response.headers.get('content-type') || ''
    if (!response.ok || !contentType.includes('application/json')) {
      return {}
    }
    const payload = await response.json()
    return payload?.ratings && typeof payload.ratings === 'object' ? payload.ratings : {}
  } catch {
    return {}
  }
}

export async function submitSchemeRating(schemeId, rating) {
  const response = await fetch(`${API_BASE_URL}/api/ratings/${encodeURIComponent(schemeId)}`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ rating }),
  })

  if (response.status === 401) {
    const err = new Error('Please login to rate this scheme.')
    err.status = 401
    throw err
  }

  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    throw new Error('Ratings service is unavailable in this environment.')
  }

  const payload = await response.json()
  if (!response.ok) {
    throw new Error(payload?.message || `Could not save rating (HTTP ${response.status}).`)
  }
  return payload
}
