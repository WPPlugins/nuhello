import { InboxItemKind } from '@plugins/types/inbox.enums'

import { WordpressConversationDetail } from '@/components/wordpress-conversation-detail'
import { WordpressTicketDetail } from '@/components/wordpress-ticket-detail'
import type { IWordpressInboxDetailProps } from '@/models/inbox.interfaces'

export function WordpressInboxDetail({ row }: IWordpressInboxDetailProps) {
  if (row.kind === InboxItemKind.Ticket) {
    return <WordpressTicketDetail ticketId={row.id} />
  }
  return <WordpressConversationDetail conversationId={row.id} />
}
