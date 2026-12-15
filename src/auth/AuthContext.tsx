import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import {
  cloudConfigured, currentUser, loadProfile, readSession, refreshSession,
  register, revokeSession, signIn, storeSession,
  type AuthSession, type Profile,
} from './cloud'

interface AuthValue {
  configured: boolean
  loading: boolean
  profile: Profile | null
  session: AuthSession | null
  error: string | null
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => Promise<void>
  getToken: () => Promise<string>
}
const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(cloudConfigured)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [session, setSession] = useState<AuthSession | null>(null)
  const [error, setError] = useState<string | null>(null)

  const establish = useCallback(async (next: AuthSession) => {
    // Validate session and load RLS-protected role from DB — not from editable user metadata.
    const user = await currentUser(next.access_token)
    const actualProfile = await loadProfile(next.access_token, user.id)
    storeSession(next)
    setSession(next)
    setProfile(actualProfile)
    setError(null)
  }, [])

  useEffect(() => {
    if (!cloudConfigured) return
    let canceled = false
    const restore = async () => {
      const stored = readSession()
      if (!stored) { if (!canceled) setLoading(false); return }
      try {
        const updated = stored.expires_at <= Math.floor(Date.now() / 1000) + 90
          ? await refreshSession(stored) : stored
        if (canceled) return
        await establish(updated)
      } catch (e) {
        if (!canceled) {
          setError(e instanceof Error ? e.message : 'Could not restore your login.')
          storeSession(null)
          setProfile(null)
          setSession(null)
        }
      } finally { if (!canceled) setLoading(false) }
    }
    void restore()
    return () => { canceled = true }
  }, [establish])

  const login = async (email: string, password: string) => {
    setError(null)
    const next = await signIn(email, password)
    await establish(next)
  }

  const signup = async (email: string, password: string, name: string) => {
    const result = await register(email, password, name)
    if (result.session) await establish(result.session)
    return result.needsVerification
  }

  const logout = async () => {
    const old = session
    storeSession(null)
    setSession(null)
    setProfile(null)
    setError(null)
    if (old) {
      try { await revokeSession(old.access_token) } catch { /* Local logout must still succeed when offline. */ }
    }
  }

  const getToken = async (): Promise<string> => {
    const stored = readSession()
    if (!stored) throw Error('Please sign in again.')
    if (stored.expires_at > Math.floor(Date.now() / 1000) + 90) return stored.access_token
    try {
      const updated = await refreshSession(stored)
      storeSession(updated)
      setSession(updated)
      return updated.access_token
    } catch {
      storeSession(null)
      setSession(null)
      setProfile(null)
      throw Error('Your session expired. Please sign in again.')
    }
  }

  return (
    <AuthContext.Provider value={{ configured: cloudConfigured, loading, profile, session, error, login, signup, logout, getToken }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthValue {
  const context = useContext(AuthContext)
  if (!context) throw Error('useAuth must be used within AuthProvider')
  return context
}
