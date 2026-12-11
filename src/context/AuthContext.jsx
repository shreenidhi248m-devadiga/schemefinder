import { createContext, useContext, useState } from 'react'

const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  pendingSearch: null,
  setPendingSearch: () => {},
  clearPendingSearch: () => {},
  setAuthenticatedUser: () => {},
  logout: () => {},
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
  const [pendingSearch, setPendingSearchState] = useState(readPendingSearch)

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
    setUser(userData || { authenticated: true })
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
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
