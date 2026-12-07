import { ChatbotAvailability } from '@plugins/ui/screen.enums'

import type { IChatbotSitePayload } from '@/models/chatbot.interfaces'
import { isMatchedToSite } from '@/services/chatbot.service'

const INITIALS_LENGTH = 2
const HTTPS_PROTOCOL = 'https:'
const LOGO_HOST_SUFFIX = '.digitaloceanspaces.com'

function trustedLogoUrl(logoUrl: string | null) {
  if (logoUrl === null) {
    return null
  }
  try {
    const url = new URL(logoUrl)
    const isTrusted =
      url.protocol === HTTPS_PROTOCOL &&
      url.username === '' &&
      url.hostname.endsWith(LOGO_HOST_SUFFIX)
    return isTrusted ? url.href : null
  } catch {
    return null
  }
}

function initialsFor(name: string) {
  const letters = name
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .join('')
    .replace(/[^a-zA-Z]/g, '')
  const sliced = letters.slice(0, INITIALS_LENGTH)
  return (sliced === '' ? 'NU' : sliced).toUpperCase()
}

function hostLabel(website: string) {
  try {
    return new URL(website).host
  } catch {
    return website
  }
}

function detailFor(payload: IChatbotSitePayload) {
  if (isMatchedToSite(payload)) {
    return 'Already set to this site'
  }
  if (payload.chatbot.website === null || payload.chatbot.website === '') {
    return 'No site yet'
  }
  return hostLabel(payload.chatbot.website)
}

function availabilityFor(payload: IChatbotSitePayload) {
  if (isMatchedToSite(payload)) {
    return ChatbotAvailability.Matched
  }
  return payload.chatbot.isPublished ? ChatbotAvailability.Idle : ChatbotAvailability.Paused
}

export function toChatbotOption(payload: IChatbotSitePayload) {
  return {
    id: payload.chatbot.id,
    name: payload.chatbot.name,
    initials: initialsFor(payload.chatbot.name),
    detail: detailFor(payload),
    availability: availabilityFor(payload),
    logoUrl: trustedLogoUrl(payload.chatbot.logoUrl),
  }
}
