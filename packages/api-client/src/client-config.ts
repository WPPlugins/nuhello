export interface IApiClientConfig {
  baseURL: string
  getAuthHeaders: () => Record<string, string>
  onUnauthorized?: () => void
  refreshSession?: () => Promise<string | null>
}

const config: IApiClientConfig = {
  baseURL: '',
  getAuthHeaders: () => ({}),
}

export function configureApiClient(payload: IApiClientConfig) {
  config.baseURL = payload.baseURL
  config.getAuthHeaders = payload.getAuthHeaders
  config.onUnauthorized = payload.onUnauthorized
  config.refreshSession = payload.refreshSession
}

export function getApiClientConfig() {
  return config
}
