import { afterEach, describe, expect, it } from 'vitest'
import { readSession, storeSession, type AuthSession } from './cloud'

const fake: AuthSession = {
  access_token: 'test-only-access-token',
  refresh_token: 'test-only-refresh-token',
  expires_at: 1900000000,
  user: { id: 'test-student-id', email: 'student@example.org' },
}

describe('Phase 02 session cache', () => {
  afterEach(() => storeSession(null))

  it('round-trips an authenticated browser-tab session', () => {
    storeSession(fake)
    expect(readSession()?.user.id).toBe('test-student-id')
  })

  it('clears tokens on sign out', () => {
    storeSession(fake)
    storeSession(null)
    expect(readSession()).toBeNull()
  })

  it('does not trust malformed session JSON', () => {
    sessionStorage.setItem('aurora-cloud-session-v1', '{broken json')
    expect(readSession()).toBeNull()
  })
})
