import { configureApiClient } from '@plugins/api-client/config'
import type { ISavedChatbotResult } from '@/models/chatbot.interfaces'
import type {
  IConfigureNuhelloApiPayload,
  INuhelloWindowConfig,
} from '@/models/window-config.interfaces'

const DEV_TOKEN = import.meta.env.VITE_DEV_TOKEN ?? ''

const FALLBACK_CONFIG: INuhelloWindowConfig = {
  apiBase: import.meta.env.VITE_API_BASE ?? '',
  appBase: import.meta.env.VITE_APP_BASE ?? 'https://dashboard.nuhello.com',
  token: DEV_TOKEN,
  organizationId: import.meta.env.VITE_DEV_ORGANIZATION_ID ?? '',
  botId: import.meta.env.VITE_DEV_BOT_ID ?? '',
  chatbotUrl: '',
  widgetUrl: '',
  isWidgetEnabled: false,
  restNonce: '',
  sessionUrl: '',
  storeUrl: '',
  isWooCommerceActive: false,
  isConnected: DEV_TOKEN !== '',
  connectUrl: '',
  disconnectUrl: '',
  connectStatus: '',
  user: null,
  siteLabel: 'this site',
  wpEmail: '',
  pluginVersion: '',
  pluginInstalledLabel: 'Installed on this site',
}

export function getNuhelloConfig() {
  return window.nuhelloConfig ?? FALLBACK_CONFIG
}

async function rotateWordpressSession() {
  const config = getNuhelloConfig()
  if (config.sessionUrl === '') {
    return null
  }

  try {
    const response = await fetch(config.sessionUrl, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': config.restNonce },
    })

    if (!response.ok) {
      return null
    }

    const body: unknown = await response.json()
    const token = readRotatedToken(body)
    if (token === null) {
      return null
    }

    config.token = token
    return token
  } catch {
    return null
  }
}

function readRotatedToken(body: unknown) {
  if (typeof body !== 'object' || body === null) {
    return null
  }

  const { token } = body as Record<string, unknown>
  return typeof token === 'string' && token !== '' ? token : null
}

export function rememberSavedChatbot(savedChatbot: ISavedChatbotResult) {
  const config = getNuhelloConfig()
  config.botId = savedChatbot.botId
  if (savedChatbot.organizationId !== '') {
    config.organizationId = savedChatbot.organizationId
  }
}

export function configureNuhelloApi(payload: IConfigureNuhelloApiPayload) {
  const config = getNuhelloConfig()
  configureApiClient({
    baseURL: config.apiBase,
    getAuthHeaders: () => ({
      Authorization: `Bearer ${config.token}`,
      'x-organization-id': config.organizationId,
    }),
    onUnauthorized: payload.onUnauthorized,
    refreshSession: rotateWordpressSession,
  })
}
