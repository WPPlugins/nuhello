export interface IChatbotSummary {
  _id: string
  name: string
  website: string | null
  isPublished: boolean
}

export interface IWordpressChatbot {
  id: string
  name: string
  website: string | null
  isPublished: boolean
  organizationId: string | null
  logoUrl: string | null
  linkedShopDomain: string | null
}

export interface IExtensionChatbot {
  id: string
  name: string
  website: string | null
  isPublished: boolean
  organizationId: string | null
  logoUrl: string | null
}

export interface IChatbotEmbed {
  siteKey: string
  scriptUrl: string
  website: string | null
  isEnabled: boolean
}

export interface IShopifyWidgetVisibility {
  isVisible: boolean
}

export interface ISetShopifyWidgetVisibilityPayload {
  shopDomain: string
  isVisible: boolean
}

export interface IChatbotSettings {
  name?: string
  description?: string
  accentColor?: string
  initialMessage?: string
  inputPlaceholderText?: string
  userMsgBgColor?: string
  aiMsgBgColor?: string
}

export interface IChatbotDetail extends IChatbotSummary {
  settings: IChatbotSettings
}

export interface IUpdateChatbotSettingsPayload {
  botId: string
  settings: IChatbotSettings
}

export interface ICreateShopifyChatbotPayload {
  name: string
  shopDomain: string
}

export interface ICreatedChatbot {
  chatbotId: string
}
