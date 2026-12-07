import type { InboxFilterKey, InboxItemKind, InboxQueue } from './inbox.enums'

export interface IInboxPerson {
  name?: string | null
  email?: string | null
}

export interface IInboxConversationItem {
  kind: InboxItemKind.Conversation
  conversation_id: string
  subject: string
  summary?: string | null
  queue: InboxQueue
  starred?: boolean
  unread_agent_count?: number
  last_message_time?: string | null
  custom_parameters?: IInboxPerson | null
}

export interface IInboxTicketItem {
  kind: InboxItemKind.Ticket
  id: string
  subject: string
  summary?: string | null
  queue: InboxQueue
  starred?: boolean
  viewed?: boolean
  last_updated?: string | null
  created_at?: string | null
  contact?: IInboxPerson | null
}

export type IInboxItem = IInboxConversationItem | IInboxTicketItem

export type IInboxQueueCounts = Record<InboxQueue, number>

export interface IInboxPage {
  items: IInboxItem[]
  total: number
  page: number
  take: number
  queue_counts: IInboxQueueCounts
}

export interface IListInboxPayload {
  botId: string
  queue?: InboxQueue
  search?: string
  page?: number
  take?: number
}

export interface IInboxMessage {
  query?: string | null
  response?: string | null
  timestamp?: string | null
  message_origin?: string | null
}

export interface IInboxConversation {
  conversation_id: string
  title: string
  visitor_uuid?: string | null
  messages: IInboxMessage[]
}

export interface IGetInboxConversationPayload {
  botId: string
  conversationId: string
}

export interface IReplyToInboxConversationPayload {
  botId: string
  conversationId: string
  text: string
}

export interface IInboxReplyResult {
  ok: boolean
  delivered: boolean
}

export interface IInboxFilter {
  key: InboxFilterKey
  label: string
  queue: InboxQueue | null
}
