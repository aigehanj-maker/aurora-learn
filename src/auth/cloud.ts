/**
 * Phase 02 minimal Supabase HTTP client. Auth is handled by Supabase GoTrue,
 * and authorization is enforced by PostgreSQL RLS (never by the UI alone).
 * Only the public project URL and publishable/anon key belong in VITE_* vars.
 * No server/service-role secret should ever be placed in this frontend.
 */
export type Role = 'student' | 'admin'
export type Profile = { id: string; display_name: string; role: Role; created_at: string }
export type Grade = { id: string; name: string; sort_order: number }
export type CloudSubject = { id: string; grade_id: string; name: string; medium: 'en' | 'si' | 'bilingual'; description: string }
export type AuthUser = { id: string; email?: string }
export type AuthSession = { access_token: string; refresh_token: string; expires_at: number; user: AuthUser }

const rawUrl = (import.meta.env.VITE_SUPABASE_URL ?? '').trim()
const key = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim()
export const cloudConfigured = Boolean(/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(rawUrl) && key)
const baseUrl = rawUrl.replace(/\/$/, '')
const SESSION_STORAGE_KEY = 'aurora-cloud-session-v1'

function toMessage(result: unknown, status: number): string {
  if (result && typeof result === 'object') {
    const item = result as Record<string, unknown>
    for (const k of ['msg', 'message', 'error_description', 'error']) {
      if (typeof item[k] === 'string' && item[k]) return item[k]
    }
  }
  return `Request failed (${status}). Check your Supabase settings and database migration.`
}

async function request<T>(path: string, options: { method?: string; body?: unknown; accessToken?: string; prefer?: string } = {}): Promise<T> {
  if (!cloudConfigured) throw Error('Supabase connection is not configured.')
  const response = await fetch(`${baseUrl}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      apikey: key,
      ...(options.accessToken ? { Authorization: `Bearer ${options.accessToken}` } : {}),
      ...(options.body === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...(options.prefer ? { Prefer: options.prefer } : {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  })
  const txt = await response.text()
  let content: unknown = null
  try { content = txt ? JSON.parse(txt) : null } catch { content = null }
  if (!response.ok) throw Error(toMessage(content, response.status))
  return content as T
}

export function readSession(): AuthSession | null {
  try {
    const value = sessionStorage.getItem(SESSION_STORAGE_KEY)
    if (!value) return null
    const parsed = JSON.parse(value) as AuthSession
    return parsed?.access_token && parsed?.refresh_token && parsed?.user?.id ? parsed : null
  } catch { return null }
}

export function storeSession(session: AuthSession | null): void {
  if (session) sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
  else sessionStorage.removeItem(SESSION_STORAGE_KEY)
}

function normalizeSession(data: { access_token: string; refresh_token: string; expires_in?: number; expires_at?: number; user: AuthUser }): AuthSession {
  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: data.expires_at ?? Math.floor(Date.now() / 1000) + (data.expires_in ?? 3600),
    user: { id: data.user.id, email: data.user.email },
  }
}

export async function signIn(email: string, password: string): Promise<AuthSession> {
  const result = await request<{access_token: string; refresh_token: string; expires_in: number; user: AuthUser}>('/auth/v1/token?grant_type=password', {
    method: 'POST', body: { email, password },
  })
  return normalizeSession(result)
}

export async function register(email: string, password: string, name: string): Promise<{ needsVerification: boolean; session: AuthSession | null }> {
  const result = await request<{access_token?: string; refresh_token?: string; expires_in?: number; user: AuthUser}>('/auth/v1/signup', {
    method: 'POST', body: { email, password, data: { display_name: name.trim().slice(0, 80) } },
  })
  return {
    needsVerification: !result.access_token,
    session: result.access_token && result.refresh_token ? normalizeSession(result as Parameters<typeof normalizeSession>[0]) : null,
  }
}

export async function refreshSession(old: AuthSession): Promise<AuthSession> {
  const result = await request<{access_token: string; refresh_token: string; expires_in: number; user: AuthUser}>('/auth/v1/token?grant_type=refresh_token', {
    method: 'POST', body: { refresh_token: old.refresh_token },
  })
  return normalizeSession(result)
}

export async function currentUser(token: string): Promise<AuthUser> {
  return request<AuthUser>('/auth/v1/user', { accessToken: token })
}

export async function revokeSession(token: string): Promise<void> {
  await request<unknown>('/auth/v1/logout', { method: 'POST', accessToken: token })
}

export async function loadProfile(token: string, id: string): Promise<Profile> {
  const result = await request<Profile[]>(`/rest/v1/profiles?id=eq.${encodeURIComponent(id)}&select=id,display_name,role,created_at`, { accessToken: token })
  if (!result.length) throw Error('Your profile was not found. Run the Phase 02 database migration before signing in.')
  return result[0]
}

export async function listGrades(token: string): Promise<Grade[]> {
  return request<Grade[]>('/rest/v1/grades?select=id,name,sort_order&order=sort_order.asc,name.asc', { accessToken: token })
}
export async function addGrade(token: string, name: string): Promise<Grade> {
  const rows = await request<Grade[]>('/rest/v1/grades?select=id,name,sort_order', { method: 'POST', body: { name: name.trim() }, accessToken: token, prefer: 'return=representation' })
  return rows[0]
}
export async function deleteGrade(token: string, id: string): Promise<void> {
  await request<unknown>(`/rest/v1/grades?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE', accessToken: token })
}
export async function listSubjects(token: string): Promise<CloudSubject[]> {
  return request<CloudSubject[]>('/rest/v1/subjects?select=id,grade_id,name,medium,description&order=name.asc', { accessToken: token })
}
export async function addSubject(token: string, values: Omit<CloudSubject, 'id'>): Promise<CloudSubject> {
  const rows = await request<CloudSubject[]>('/rest/v1/subjects?select=id,grade_id,name,medium,description', { method: 'POST', body: values, accessToken: token, prefer: 'return=representation' })
  return rows[0]
}
export async function deleteSubject(token: string, id: string): Promise<void> {
  await request<unknown>(`/rest/v1/subjects?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE', accessToken: token })
}
export async function updateGrade(token: string, id: string, name: string): Promise<void> {
  await request<unknown>(`/rest/v1/grades?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: { name: name.trim() }, accessToken: token })
}
export async function updateSubject(token: string, id: string, values: Partial<Omit<CloudSubject, 'id'>>): Promise<void> {
  await request<unknown>(`/rest/v1/subjects?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: values, accessToken: token })
}
