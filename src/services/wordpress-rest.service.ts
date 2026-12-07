import { getNuhelloConfig } from '@/config/client-config'
import { WordpressRestMethod } from '@/models/store.enums'
import type { IPostToWordpressPayload, IRequestWordpressPayload } from '@/models/chatbot.interfaces'

const UNAVAILABLE_MESSAGE = 'This site cannot save changes.'
const REJECTED_MESSAGE = 'WordPress rejected the change.'

export async function requestWordpress<TResult>(payload: IRequestWordpressPayload<TResult>) {
  if (payload.url === '') {
    throw new Error(UNAVAILABLE_MESSAGE)
  }

  const response = await fetch(payload.url, {
    method: payload.method,
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      'X-WP-Nonce': getNuhelloConfig().restNonce,
    },
    body: payload.body === null ? null : JSON.stringify(payload.body),
  })

  const body: unknown = await response.json()
  if (!response.ok) {
    throw new Error(readWordpressMessage(body))
  }

  return payload.parse(body)
}

export async function postToWordpress<TResult>(payload: IPostToWordpressPayload<TResult>) {
  return requestWordpress({
    url: payload.url,
    method: WordpressRestMethod.Post,
    body: payload.body,
    parse: payload.parse,
  })
}

function readWordpressMessage(body: unknown) {
  if (typeof body !== 'object' || body === null || !('message' in body)) {
    return REJECTED_MESSAGE
  }

  const { message } = body
  return typeof message === 'string' && message !== '' ? message : REJECTED_MESSAGE
}
