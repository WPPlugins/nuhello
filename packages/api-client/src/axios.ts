import axios, { type AxiosError } from 'axios'

import { getApiClientConfig } from './client-config'

const UNAUTHORIZED_STATUS = 401
const REQUEST_TIMEOUT_MS = 120_000

const baseHeaders = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
}

export const apiInstance = axios.create({ headers: baseHeaders, timeout: REQUEST_TIMEOUT_MS })

apiInstance.interceptors.request.use((requestConfig) => {
  const { baseURL, getAuthHeaders } = getApiClientConfig()
  requestConfig.baseURL = baseURL
  requestConfig.headers = requestConfig.headers ?? {}
  const auth = getAuthHeaders()
  for (const [key, value] of Object.entries(auth)) {
    requestConfig.headers[key] = value
  }
  return requestConfig
})

const retriedRequests = new WeakSet<object>()

apiInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status !== UNAUTHORIZED_STATUS) {
      return Promise.reject(error)
    }

    const { refreshSession, onUnauthorized } = getApiClientConfig()
    const requestConfig = error.config

    if (refreshSession && requestConfig && !retriedRequests.has(requestConfig)) {
      const refreshedToken = await refreshSession()
      if (refreshedToken !== null) {
        retriedRequests.add(requestConfig)
        return apiInstance.request(requestConfig)
      }
    }

    onUnauthorized?.()
    return Promise.reject(error)
  },
)

export function unwrapEnvelope<TPayload>(data: unknown) {
  if (data && typeof data === 'object' && 'payload' in data) {
    return (data as { payload: TPayload }).payload
  }
  return data as TPayload
}
