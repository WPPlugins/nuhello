import type { IInboxMessage } from '@plugins/types/inbox'
import type { ITicketMessage } from '@plugins/types/ticket'
import { InboxMessageOrigin } from '@plugins/types/inbox.enums'

import { ANONYMOUS_VISITOR } from './inbox-row.service'

const VISITOR_INITIALS = 'AV'
const AGENT_AUTHOR = 'Agent'
const AGENT_INITIALS = 'AG'
const BOT_AUTHOR = 'nuAI'
const BOT_INITIALS = 'AI'

interface IInboxMessageLinePayload {
  message: IInboxMessage
  index: number
}

function visitorLine(payload: IInboxMessageLinePayload): ITicketMessage[] {
  const body = payload.message.query?.trim() ?? ''
  if (body === '') {
    return []
  }
  return [
    {
      id: `${payload.index}-visitor`,
      author: ANONYMOUS_VISITOR,
      initials: VISITOR_INITIALS,
      sentAt: payload.message.timestamp ?? null,
      isOutbound: false,
      body,
    },
  ]
}

function replyLine(payload: IInboxMessageLinePayload): ITicketMessage[] {
  const body = payload.message.response?.trim() ?? ''
  if (body === '') {
    return []
  }
  const isAgent = payload.message.message_origin === InboxMessageOrigin.Agent
  return [
    {
      id: `${payload.index}-reply`,
      author: isAgent ? AGENT_AUTHOR : BOT_AUTHOR,
      initials: isAgent ? AGENT_INITIALS : BOT_INITIALS,
      sentAt: payload.message.timestamp ?? null,
      isOutbound: true,
      body,
    },
  ]
}

export function toConversationMessages(messages: readonly IInboxMessage[]) {
  return messages.flatMap((message, index) => [
    ...visitorLine({ message, index }),
    ...replyLine({ message, index }),
  ])
}
