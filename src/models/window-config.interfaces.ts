export interface INuhelloConnectedUser {
  email: string
  fullName: string
  picture: string
}

export interface INuhelloWindowConfig {
  apiBase: string
  appBase: string
  token: string
  organizationId: string
  botId: string
  chatbotUrl: string
  widgetUrl: string
  isWidgetEnabled: boolean
  restNonce: string
  sessionUrl: string
  storeUrl: string
  isWooCommerceActive: boolean
  isConnected: boolean
  connectUrl: string
  disconnectUrl: string
  connectStatus: string
  user: INuhelloConnectedUser | null
  siteLabel: string
  wpEmail: string
  pluginVersion: string
  pluginInstalledLabel: string
}

export interface IConfigureNuhelloApiPayload {
  onUnauthorized: () => void
}

declare global {
  interface Window {
    nuhelloConfig?: INuhelloWindowConfig
  }
}
