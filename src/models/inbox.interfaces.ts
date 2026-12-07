import type { InboxQueue } from '@plugins/types/inbox.enums'
import type { IInboxRow } from '@plugins/ui/inbox.interfaces'

export interface IUseInboxPayload {
  queue: InboxQueue | null
  searchTerm: string
}

export interface IWordpressInboxDetailProps {
  row: IInboxRow
}

export interface IWordpressConversationDetailProps {
  conversationId: string
}
