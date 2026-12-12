import { createContext, useContext, useEffect, useState } from 'react'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '')

const AuthContext = createContext({
  user: null,
  authLoading: true,
  isAuthenticated: false,
  pendingSearch: null,
  setPendingSearch: () => {},
  clearPendingSearch: () => {},
  setAuthenticatedUser: () => {},
  logout: async () => {},
})

const PENDING_SEARCH_KEY = 'schemefinder-pending-search'

function readPendingSearch() {
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(PENDING_SEARCH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [pendingSearch, setPendingSearchState] = useState(readPendingSearch)

  useEffect(() => {
    const controller = new AbortController()

    async function verifySession() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
          method: 'GET',
          credentials: 'include',
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        })
        const contentType = response.headers.get('content-type') || ''
        if (response.ok && contentType.includes('application/json')) {
          const data = await response.json()
          if (data?.authenticated && data?.user) {
            setUser(data.user)
          }
        }
      } catch {
        // Unauthenticated or offline
      } finally {
        setAuthLoading(false)
      }
    }

    verifySession()
    return () => controller.abort()
  }, [])

  const setPendingSearch = (criteria) => {
    setPendingSearchState(criteria)
    try {
      sessionStorage.setItem(PENDING_SEARCH_KEY, JSON.stringify(criteria))
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  const clearPendingSearch = () => {
    setPendingSearchState(null)
    try {
      sessionStorage.removeItem(PENDING_SEARCH_KEY)
    } catch {
      // Ignore storage errors
    }
  }

  const setAuthenticatedUser = (userData) => {
    setUser(
      userData
        ? {
            id: userData.id,
            name: userData.name || userData.fullName || '',
            email: userData.email || '',
          }
        : null
    )
  }

  const logout = async () => {
    try {
      await fetch(`${API_BASE_URL}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      })
    } catch {
      // Proceed with local state clear even if network fails
    }
    setUser(null)
    clearPendingSearch()
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        authLoading,
        isAuthenticated: Boolean(user),
        pendingSearch,
        setPendingSearch,
        clearPendingSearch,
        setAuthenticatedUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
