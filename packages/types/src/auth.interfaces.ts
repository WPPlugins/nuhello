export interface IAuthenticatedUser {
  id: string
  email: string
  fullName: string
  picture?: string
  provider?: string
  isVerified?: boolean
}

export interface IAuthSession {
  accessToken: string
  refreshToken: string
  user: IAuthenticatedUser
}

export interface IValidateSessionPayload {
  email: string
  key: string
}

export interface IResumeShopifySessionPayload {
  sessionToken: string
}

export interface IRecordShopifyInstallPayload {
  sessionToken: string
}

export interface IShopifyInstallRecord {
  shopDomain: string
}

export interface IDisconnectShopifyPayload {
  shopDomain: string
}

export interface IValidateExtensionSessionPayload {
  email: string
  key: string
  browserLabel?: string
}

export interface IDisconnectExtensionPayload {
  installId: string
}

export interface IOrganizationSummary {
  _id: string
  name: string
  isDefaultOrganization?: boolean
}

export interface IRevokeResult {
  revoked: boolean
}

export interface IShopifyActiveChatbot {
  chatbotId: string | null
}

export interface ISetShopifyActiveChatbotPayload {
  shopDomain: string
  chatbotId: string
}
