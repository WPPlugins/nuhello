import type { IInboxListState } from './inbox.interfaces'

import { InboxEmptyState } from './inbox-empty-state'
import { InboxRowList } from './inbox-row-list'
import { TicketListSkeleton } from './ticket-list-skeleton'

interface IInboxListPanelProps {
  list: IInboxListState
  selectedId: string
  onSelect: (rowId: string) => void
}

export function InboxListPanel({ list, selectedId, onSelect }: IInboxListPanelProps) {
  if (list.isPending) {
    return <TicketListSkeleton />
  }

  if (list.rows.length === 0) {
    return <InboxEmptyState searchTerm={list.searchTerm} />
  }

  return <InboxRowList rows={list.rows} selectedId={selectedId} onSelect={onSelect} />
}
