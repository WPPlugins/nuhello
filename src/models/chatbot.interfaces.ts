import type { WordpressRestMethod } from '@/models/store.enums'
import type { IWordpressChatbot } from '@plugins/types/chatbot'

export interface ISaveChatbotPayload {
  botId: string
}

export interface IAutoSelectChatbotPayload {
  chatbots: IWordpressChatbot[]
  siteLabel: string
}

export interface IWebsiteSitePayload {
  website: string | null
  siteLabel: string
}

export interface IChatbotSitePayload {
  chatbot: IWordpressChatbot
  siteLabel: string
}

export interface IPostToWordpressPayload<TResult> {
  url: string
  body: unknown
  parse: (value: unknown) => TResult
}

export interface IRequestWordpressPayload<TResult> extends IPostToWordpressPayload<TResult> {
  method: WordpressRestMethod
}

export interface ISaveWidgetPayload {
  isEnabled: boolean
}

export interface ISavedWidgetResult {
  isEnabled: boolean
}

export interface ISavedChatbotResult {
  botId: string
  organizationId: string
}
