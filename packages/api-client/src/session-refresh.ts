import type { IRotatedSession, ISessionRefreshPayload } from './session-refresh.interfaces'

export function createSessionRefresher(payload: ISessionRefreshPayload) {
  let inFlight: Promise<string | null> | null = null

  async function requestRotatedSession(refreshToken: string) {
    const response = await fetch(`${payload.baseURL}/auth/session/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })

    if (!response.ok) {
      return null
    }

    const body: unknown = await response.json()
    const rotated = readRotatedSession(body)
    if (rotated === null) {
      return null
    }

    await payload.persist(rotated)
    return rotated.token
  }

  return async function refreshSession() {
    if (inFlight !== null) {
      return inFlight
    }

    const refreshToken = await payload.read()
    if (refreshToken === null || refreshToken.length === 0) {
      return null
    }

    inFlight = requestRotatedSession(refreshToken)
      .catch(() => null)
      .finally(() => {
        inFlight = null
      })

    return inFlight
  }
}

function readRotatedSession(body: unknown): IRotatedSession | null {
  if (typeof body !== 'object' || body === null) {
    return null
  }

  const envelope = 'payload' in body ? (body as Record<string, unknown>).payload : body
  if (typeof envelope !== 'object' || envelope === null) {
    return null
  }

  const { token, refreshToken } = envelope as Record<string, unknown>
  if (typeof token !== 'string' || typeof refreshToken !== 'string') {
    return null
  }

  return { token, refreshToken }
}
