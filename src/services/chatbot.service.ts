import { getNuhelloConfig } from '@/config/client-config'
import type {
  IAutoSelectChatbotPayload,
  IChatbotSitePayload,
  ISaveChatbotPayload,
  ISavedChatbotResult,
  IWebsiteSitePayload,
} from '@/models/chatbot.interfaces'
import { postToWordpress } from '@/services/wordpress-rest.service'

function hostOf(value: string) {
  try {
    return new URL(value).host.toLowerCase()
  } catch {
    return ''
  }
}

export function isSameSite(payload: IWebsiteSitePayload) {
  return payload.website !== null && hostOf(payload.website) === payload.siteLabel.toLowerCase()
}

function websiteMatches(payload: IAutoSelectChatbotPayload) {
  if (payload.siteLabel === '') {
    return []
  }
  return payload.chatbots.filter((chatbot) =>
    isSameSite({ website: chatbot.website, siteLabel: payload.siteLabel }),
  )
}

export function autoSelectChatbot(payload: IAutoSelectChatbotPayload) {
  if (payload.chatbots.length === 1) {
    return payload.chatbots[0] ?? null
  }
  const matches = websiteMatches(payload)
  return matches.length === 1 ? (matches[0] ?? null) : null
}

export function isMatchedToSite(payload: IChatbotSitePayload) {
  return isSameSite({ website: payload.chatbot.website, siteLabel: payload.siteLabel })
}

function isSavedChatbotResult(value: unknown): value is ISavedChatbotResult {
  return (
    typeof value === 'object' &&
    value !== null &&
    'botId' in value &&
    typeof value.botId === 'string' &&
    'organizationId' in value &&
    typeof value.organizationId === 'string'
  )
}

function parseSavedChatbotResult(value: unknown) {
  if (!isSavedChatbotResult(value)) {
    throw new Error('WordPress returned a malformed chatbot response.')
  }
  return value
}

export async function saveChatbot(payload: ISaveChatbotPayload) {
  return postToWordpress({
    url: getNuhelloConfig().chatbotUrl,
    body: payload,
    parse: parseSavedChatbotResult,
  })
}
