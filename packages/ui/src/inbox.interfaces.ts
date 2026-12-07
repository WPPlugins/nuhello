import type { InboxItemKind, InboxQueue } from '@plugins/types/inbox.enums'

export interface IInboxRow {
  id: string
  kind: InboxItemKind
  person: string
  initials: string
  subject: string
  preview: string
  queue: InboxQueue
  receivedAt: string | null
  isUnread: boolean
  isStarred: boolean
}

export interface IInboxListState {
  rows: readonly IInboxRow[]
  isPending: boolean
  searchTerm: string
}

export interface IInboxNavItem {
  id: string
}
