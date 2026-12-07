import type {
  IInboxConversationItem,
  IInboxItem,
  IInboxPerson,
  IInboxTicketItem,
} from '@plugins/types/inbox'
import { InboxItemKind } from '@plugins/types/inbox.enums'

import type { IInboxRow } from './inbox.interfaces'

export const ANONYMOUS_VISITOR = 'Anonymous Visitor'

const INITIALS_LENGTH = 2

function personName(person: IInboxPerson | null | undefined) {
  const name = person?.name?.trim() ?? ''
  if (name !== '') {
    return name
  }
  const email = person?.email?.trim() ?? ''
  return email !== '' ? email : ANONYMOUS_VISITOR
}

function toInitials(name: string) {
  return name
    .split(/\s+/)
    .filter((word) => word !== '')
    .slice(0, INITIALS_LENGTH)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
}

function ticketRow(item: IInboxTicketItem): IInboxRow {
  const person = personName(item.contact)
  return {
    id: item.id,
    kind: item.kind,
    person,
    initials: toInitials(person),
    subject: item.subject,
    preview: item.summary ?? '',
    queue: item.queue,
    receivedAt: item.last_updated ?? item.created_at ?? null,
    isUnread: item.viewed === false,
    isStarred: item.starred === true,
  }
}

function conversationRow(item: IInboxConversationItem): IInboxRow {
  const person = personName(item.custom_parameters)
  return {
    id: item.conversation_id,
    kind: item.kind,
    person,
    initials: toInitials(person),
    subject: item.subject,
    preview: item.summary ?? '',
    queue: item.queue,
    receivedAt: item.last_message_time ?? null,
    isUnread: (item.unread_agent_count ?? 0) > 0,
    isStarred: item.starred === true,
  }
}

export function toInboxRow(item: IInboxItem) {
  return item.kind === InboxItemKind.Ticket ? ticketRow(item) : conversationRow(item)
}
