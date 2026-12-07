import { isAxiosError } from 'axios'

import { getNuhelloConfig } from '@/config/client-config'
import type { ISavedWidgetResult, ISaveWidgetPayload } from '@/models/chatbot.interfaces'
import { postToWordpress } from '@/services/wordpress-rest.service'

function isSavedWidgetResult(value: unknown): value is ISavedWidgetResult {
  return (
    typeof value === 'object' &&
    value !== null &&
    'isEnabled' in value &&
    typeof value.isEnabled === 'boolean'
  )
}

function parseSavedWidgetResult(value: unknown) {
  if (!isSavedWidgetResult(value)) {
    throw new Error('WordPress returned a malformed widget response.')
  }
  return value
}

export async function saveWidgetState(payload: ISaveWidgetPayload) {
  return postToWordpress({
    url: getNuhelloConfig().widgetUrl,
    body: payload,
    parse: parseSavedWidgetResult,
  })
}

const NOT_FOUND_STATUS = 404

export function isMissingWebsiteError(error: unknown) {
  return isAxiosError(error) && error.response?.status === NOT_FOUND_STATUS
}
