import { createContext, useContext, useEffect, useMemo, useState, type PropsWithChildren } from 'react'

const AUTH_STORAGE_KEY = 'video-creative.auth.session'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'

export interface AuthSession {
  email: string
  createdAt: string
}

interface AuthContextValue {
  session: AuthSession | null
  isAuthenticated: boolean
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<void>
  register: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthSession | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return

    try {
      const parsed = JSON.parse(raw) as AuthSession
      if (parsed?.email) setSession(parsed)
    } catch {
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    session,
    isAuthenticated: Boolean(session),
    isLoading,
    signIn: async (email: string, password: string) => {
      setIsLoading(true)
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        })
        const result = (await response.json()) as { ok?: boolean; error?: string; session?: AuthSession }

        if (!response.ok || !result.ok || !result.session) {
          throw new Error(result.error ?? 'Unable to initialize session')
        }

        setSession(result.session)
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(result.session))
      } finally {
        setIsLoading(false)
      }
    },
    register: async (email: string, password: string) => {
      setIsLoading(true)
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        })
        const result = (await response.json()) as { ok?: boolean; error?: string; session?: AuthSession }

        if (!response.ok || !result.ok || !result.session) {
          throw new Error(result.error ?? '无法完成注册')
        }

        setSession(result.session)
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(result.session))
      } finally {
        setIsLoading(false)
      }
    },
    signOut: async () => {
      setIsLoading(true)
      try {
        await fetch(`${API_BASE_URL}/api/auth/logout`, { method: 'POST' }).catch(() => undefined)
        setSession(null)
        window.localStorage.removeItem(AUTH_STORAGE_KEY)
      } finally {
        setIsLoading(false)
      }
    },
  }), [isLoading, session])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
