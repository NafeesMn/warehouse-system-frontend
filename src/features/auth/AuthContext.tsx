import {
  createContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react'
import type { AuthResponse, RoleName } from '../../services/api/types'

const AUTH_STORAGE_KEY = 'warehouse.session'

export interface AuthContextValue {
  session: AuthResponse | null
  isAuthenticated: boolean
  role: RoleName | null
  login: (nextSession: AuthResponse) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

function readStoredSession(): AuthResponse | null {
  try {
    const rawValue = window.localStorage.getItem(AUTH_STORAGE_KEY)
    return rawValue ? (JSON.parse(rawValue) as AuthResponse) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthResponse | null>(() => readStoredSession())

  useEffect(() => {
    const handleUnauthorized = () => {
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
      setSession(null)
    }

    window.addEventListener('auth:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized)
  }, [])

  function login(nextSession: AuthResponse) {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextSession))
    setSession(nextSession)
  }

  function logout() {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    setSession(null)
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated: Boolean(session?.accessToken),
        role: session?.role ?? null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}